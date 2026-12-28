"use client";

import { track as vercelTrack } from "@vercel/analytics";

type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Records a conversion-style event. Sent to Vercel Web Analytics (custom events need the Pro
 * plan; on Hobby they're dropped silently) and to Google Analytics if it's been added.
 */
export function track(event: string, props: Props = {}) {
  try {
    vercelTrack(event, props);
    window.gtag?.("event", event, props);
  } catch {
    // Analytics must never break the page.
  }
}
