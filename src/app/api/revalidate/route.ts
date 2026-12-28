import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

type WebhookPayload = { _type?: string; slug?: { current?: string } };

/**
 * Sanity webhook → refresh cached blog content on publish/unpublish.
 * Configure in sanity.io/manage → API → Webhooks:
 *   URL: https://www.admolservices.com/api/revalidate
 *   Filter: _type in ["post", "testimonial"]   Projection: { _type, slug }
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
  if (body?._type === "testimonial") {
    revalidateTag("testimonial", "max");
    return NextResponse.json({ revalidated: true, type: "testimonial" });
  }
  if (body?._type !== "post") {
    return NextResponse.json({ message: "Ignored" }, { status: 200 });
  }

  revalidateTag("post", "max");
  if (body.slug?.current) revalidateTag(`post:${body.slug.current}`, "max");

  return NextResponse.json({ revalidated: true, slug: body.slug?.current ?? null });
}
