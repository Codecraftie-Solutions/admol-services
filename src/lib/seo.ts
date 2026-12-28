import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Only the real domain should be indexed. Vercel sets VERCEL_PROJECT_PRODUCTION_URL to the
 * project's primary production domain, so this flips on automatically once admolservices.com
 * is attached, and keeps the *.vercel.app copy and previews out of search results until then.
 */
export const isIndexable =
  process.env.VERCEL_ENV === "production" &&
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "").endsWith("admolservices.com");

/**
 * Full metadata for a page: canonical URL, Open Graph and Twitter tags that agree with each other.
 * Share images come from the route's `opengraph-image` file where one exists.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of appending "| Admoltech". */
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.shortName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: "en_NG",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
