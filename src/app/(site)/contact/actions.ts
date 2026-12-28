"use server";

import { site } from "@/content/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.replace(/[\r\0]/g, "").trim() : "";
}

/**
 * Sends a website enquiry by email through Resend (https://resend.com).
 * Mirrors the validation and honeypot of the legacy contact.php.
 */
export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: bots fill every field. Pretend success so they don't retry.
  if (clean(formData.get("company_website"))) {
    return { status: "success", message: "Thank you. Your enquiry has been received." };
  }

  const values = {
    name: clean(formData.get("name")).slice(0, 120),
    email: clean(formData.get("email")).slice(0, 200),
    phone: clean(formData.get("phone")).slice(0, 40),
    service: clean(formData.get("service")).slice(0, 80) || "General enquiry",
    message: clean(formData.get("message")),
  };

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (!values.name) fieldErrors.name = "Please tell us your name.";
  if (!EMAIL_RE.test(values.email)) fieldErrors.email = "Please provide a valid email address.";
  if (values.message.length < 10 || values.message.length > 5000)
    fieldErrors.message = "A sentence or two about the site and what you need, please (at least 10 characters).";
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set — enquiry not sent.");
    return {
      status: "error",
      message: `Email delivery is temporarily unavailable. Please call ${site.phones[0].display} or message us on WhatsApp.`,
      values,
    };
  }

  const subject = `Website enquiry: ${values.service.replace(/[^\w &()\-]/g, "")}`;
  const text = [
    "New enquiry from admolservices.com",
    "",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "—"}`,
    `Service: ${values.service}`,
    "",
    "Message:",
    values.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Admoltech Website <no-reply@admolservices.com>",
        to: [process.env.CONTACT_TO_EMAIL ?? site.email],
        reply_to: values.email,
        subject,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      throw new Error(`Resend responded ${res.status}`);
    }
  } catch (err) {
    console.error("[contact] send failed", err);
    return {
      status: "error",
      message: `We couldn’t send your message just now. Please call ${site.phones[0].display} or message us on WhatsApp.`,
      values,
    };
  }

  return {
    status: "success",
    message: "Your enquiry is with our team in Utako. Expect a reply during business hours.",
  };
}
