import { cacheLife, cacheTag } from "next/cache";
import { defineQuery } from "next-sanity";
import { client } from "./client";

export type CmsTestimonial = {
  _id: string;
  quote: string;
  name: string;
  role: string;
  location?: string;
  service: string;
};

const query = defineQuery(`
  *[_type == "testimonial" && approved == true] | order(order asc, _createdAt desc)[0...12]{
    _id, quote, name, role, location, service
  }
`);

/** Approved testimonials from Sanity. Tagged so the webhook can refresh them on publish. */
export async function getTestimonials(): Promise<CmsTestimonial[]> {
  "use cache";
  cacheTag("testimonial");
  cacheLife("hours");
  if (!client) return [];
  try {
    return await client.fetch<CmsTestimonial[]>(query);
  } catch (err) {
    console.error("[testimonials] Sanity fetch failed", err);
    cacheLife("minutes");
    return [];
  }
}
