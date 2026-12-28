import { cacheLife, cacheTag } from "next/cache";
import { defineQuery } from "next-sanity";
import { client } from "./client";
import { site } from "@/content/site";

export type ContactSettings = {
  phones: { display: string; href: string }[];
  whatsapp: string;
  email: string;
  address: string;
  hours?: string;
  social: { label: string; href: string }[];
};

type Raw = {
  phones?: string[];
  whatsapp?: string;
  email?: string;
  address?: string;
  hours?: string;
  social?: { platform: string; url: string }[];
};

const query = defineQuery(`*[_id == "siteSettings"][0]{ phones, whatsapp, email, address, hours, social }`);

const digits = (n: string) => n.replace(/[^\d+]/g, "");

/** Defaults used until the Site settings document exists (or if Sanity is unreachable). */
export const defaultSettings: ContactSettings = {
  phones: site.phones.map((p) => ({ ...p })),
  whatsapp: site.whatsapp,
  email: site.email,
  address: site.address,
  social: site.social.map((s) => ({ ...s })),
};

/** Contact details from Sanity "Site settings", falling back field by field to the defaults. */
export async function getSettings(): Promise<ContactSettings> {
  "use cache";
  cacheTag("settings");
  cacheLife("hours");
  if (!client) return defaultSettings;
  let raw: Raw | null = null;
  try {
    raw = await client.fetch<Raw | null>(query);
  } catch (err) {
    console.error("[settings] Sanity fetch failed, using defaults", err);
    cacheLife("minutes");
  }
  if (!raw) return defaultSettings;
  return {
    phones: raw.phones?.length
      ? raw.phones.map((p) => ({ display: p, href: `tel:${digits(p)}` }))
      : defaultSettings.phones,
    whatsapp: raw.whatsapp ? `https://wa.me/${digits(raw.whatsapp).replace("+", "")}` : defaultSettings.whatsapp,
    email: raw.email ?? defaultSettings.email,
    address: raw.address ?? defaultSettings.address,
    hours: raw.hours,
    social: raw.social?.length
      ? raw.social.map((s) => ({ label: s.platform, href: s.url }))
      : defaultSettings.social,
  };
}
