import { cacheLife, cacheTag } from "next/cache";
import { defineQuery, type PortableTextBlock } from "next-sanity";
import { client } from "./client";
import { categories } from "./categories";

export type PostImage = {
  asset: { _ref: string };
  alt?: string;
  hotspot?: { x: number; y: number };
};

export type PostCard = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  coverImage: PostImage;
};

export type Post = PostCard & {
  author?: string;
  body: PortableTextBlock[];
};

const cardFields = /* groq */ `
  _id, title, "slug": slug.current, excerpt, category, publishedAt, coverImage
`;

const postsQuery = defineQuery(`
  *[_type == "post" && defined(slug.current) && publishedAt <= now()]
    | order(publishedAt desc)[0...$limit]{ ${cardFields} }
`);

const postQuery = defineQuery(`
  *[_type == "post" && slug.current == $slug][0]{ ${cardFields}, author, body }
`);

const slugsQuery = defineQuery(`*[_type == "post" && defined(slug.current)].slug.current`);

/** All published posts are tagged "post" so a Sanity webhook can revalidate them on publish. */
export async function getPosts(limit = 100): Promise<PostCard[]> {
  "use cache";
  cacheTag("post");
  cacheLife("hours");
  if (!client) return [];
  try {
    return await client.fetch<PostCard[]>(postsQuery, { limit });
  } catch (err) {
    console.error("[posts] Sanity fetch failed", err);
    cacheLife("minutes");
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheTag("post", `post:${slug}`);
  cacheLife("hours");
  if (!client) return null;
  try {
    return await client.fetch<Post | null>(postQuery, { slug });
  } catch (err) {
    console.error("[posts] Sanity fetch failed", err);
    cacheLife("minutes");
    return null;
  }
}

export async function getPostSlugs(): Promise<string[]> {
  "use cache";
  cacheTag("post");
  cacheLife("hours");
  if (!client) return [];
  try {
    return await client.fetch<string[]>(slugsQuery);
  } catch (err) {
    console.error("[posts] Sanity fetch failed", err);
    cacheLife("minutes");
    return [];
  }
}

export function categoryLabel(value: string) {
  return categories.find((c) => c.value === value)?.title ?? value;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
