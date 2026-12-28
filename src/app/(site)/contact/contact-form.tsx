"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { services } from "@/content/services";
import { sendEnquiry, type ContactState } from "./actions";
import { cn } from "@/lib/cn";

const initialState: ContactState = { status: "idle", message: "" };

const inputCls =
  "mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-[var(--radius-card)] bg-brand-50 p-8">
        <CheckCircle2 aria-hidden className="size-8 text-brand-600" />
        <p className="text-lg font-semibold">Got it. We&apos;ll be in touch.</p>
        <p className="text-sm text-muted">{state.message}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.fieldErrors ?? {};

  return (
    <form action={formAction} noValidate className="grid gap-5 sm:grid-cols-2">
      {/* Honeypot — hidden from people, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field label="Full name" error={err.name} htmlFor="name">
        <input id="name" name="name" autoComplete="name" required defaultValue={v.name}
          aria-invalid={Boolean(err.name)} aria-describedby={err.name ? "name-error" : undefined} className={inputCls} />
      </Field>
      <Field label="Email address" error={err.email} htmlFor="email">
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={v.email}
          aria-invalid={Boolean(err.email)} aria-describedby={err.email ? "email-error" : undefined} className={inputCls} />
      </Field>
      <Field label="Phone (optional)" htmlFor="phone">
        <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className={inputCls} />
      </Field>
      <Field label="Service required" htmlFor="service">
        <select id="service" name="service" defaultValue={v.service ?? ""} className={inputCls}>
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Other">Something else</option>
        </select>
      </Field>
      <Field label="Project details" error={err.message} htmlFor="message" className="sm:col-span-2">
        <textarea id="message" name="message" rows={6} required defaultValue={v.message}
          placeholder="Where is the site? What do you need, and by when? Mention any drawings or photos you can share."
          aria-invalid={Boolean(err.message)} aria-describedby={err.message ? "message-error" : undefined}
          className={cn(inputCls, "resize-y")} />
      </Field>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-medium text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
        >
          {pending ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <Send aria-hidden className="size-4" />}
          {pending ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-xs text-muted">We reply during business hours.</p>
      </div>

      <p aria-live="polite" className={cn("text-sm sm:col-span-2", state.status === "error" ? "text-red-600" : "sr-only")}>
        {state.message}
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
