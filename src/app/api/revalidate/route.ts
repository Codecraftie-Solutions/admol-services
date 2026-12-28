import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

type WebhookPayload = { _type?: string; slug?: { current?: string } };

/**
 * Sanity webhook → refresh cached blog content on publish/unpublish.
 * Configure in sanity.io/manage → API → Webhooks:
 *   URL: https://www.admolservices.com/api/revalidate
 *   Filter: _type in ["post", "testimonial", "project", "siteSettings", "servicePlan"]   Projection: { _type, slug }
 *   Secret: same value as SANITY_REVALIDATE_SECRET
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ message: "SANITY_REVALIDATE_SECRET is not set" }, { status: 500 });
  }

  const { isValidSignature, body } = await parseBody<WebhookPayload>(req, secret, true);
  if (!isValidSignature) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }
  // Each CMS type maps to the cache tag its data functions use.
  const tagFor: Record<string, string> = {
    testimonial: "testimonial",
    project: "project",
    siteSettings: "settings",
    servicePlan: "plan",
  };
  const tag = body?._type ? tagFor[body._type] : undefined;
  if (tag) {
    revalidateTag(tag, "max");
    return NextResponse.json({ revalidated: true, type: body!._type });
  }
  if (body?._type !== "post") {
    return NextResponse.json({ message: "Ignored" }, { status: 200 });
  }

  revalidateTag("post", "max");
  if (body.slug?.current) revalidateTag(`post:${body.slug.current}`, "max");

  return NextResponse.json({ revalidated: true, slug: body.slug?.current ?? null });
}
