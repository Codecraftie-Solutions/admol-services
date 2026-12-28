"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * One listener for the whole site: records every WhatsApp, phone and email click with the page
 * it happened on, so it's clear which pages and services generate enquiries.
 */
export function ContactClickTracker() {
  const pathname = usePathname();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const channel = href.includes("wa.me")
        ? "whatsapp"
        : href.startsWith("tel:")
          ? "phone"
          : href.startsWith("mailto:")
            ? "email"
            : null;
      if (!channel) return;
      track("contact_click", { channel, page: pathname, label: (a.textContent ?? "").trim().slice(0, 60) });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [pathname]);
  return null;
}
