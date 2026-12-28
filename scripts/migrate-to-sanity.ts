/**
 * One-off: copy the built-in projects (with photos) and contact details into Sanity.
 * Run with the logged-in CLI user's token (never stored or printed):
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=upkd0ghv npx sanity exec scripts/migrate-to-sanity.ts --with-user-token
 * Safe to re-run: documents use fixed IDs, and Sanity de-duplicates identical image uploads.
 */
import { createReadStream } from "node:fs";
import { basename, join } from "node:path";
import { getCliClient } from "sanity/cli";
import { projects } from "../src/content/projects";
import { site } from "../src/content/site";

const client = getCliClient({ apiVersion: "2025-10-01" });
const publicDir = join(process.cwd(), "public");
const uploaded = new Map<string, string>();

async function uploadImage(src: string) {
  if (uploaded.has(src)) return uploaded.get(src)!;
  const asset = await client.assets.upload("image", createReadStream(join(publicDir, src)), {
    filename: basename(src),
  });
  uploaded.set(src, asset._id);
  return asset._id;
}

const key = (i: number) => `k${i}`;

async function main() {
  for (const [i, p] of projects.entries()) {
    const [place, ...rest] = p.location.split(",");
    const coverId = await uploadImage(p.cover);
    const gallery = [];
    for (const [j, g] of p.gallery.entries()) {
      gallery.push({
        _type: "image",
        _key: key(j),
        alt: g.alt,
        asset: { _type: "reference", _ref: await uploadImage(g.src) },
      });
    }
    await client.createOrReplace({
      _id: `project-${p.slug}`,
      _type: "project",
      title: p.title,
      slug: { _type: "slug", current: p.slug },
      category: p.category,
      service: p.service,
      summary: p.summary,
      metaDescription: p.metaDescription,
      order: (i + 1) * 10,
      place: place.trim(),
      state: rest.join(",").trim(),
      latitude: p.geo.lat,
      longitude: p.geo.lng,
      photographed: p.geo.date,
      headline: p.headline,
      facts: p.facts.map((f, j) => ({ _key: key(j), ...f })),
      overview: p.overview,
      scopeTitle: p.scopeTitle,
      scopeBody: p.scopeBody,
      scope: p.scope,
      closingTitle: p.closingTitle,
      closingBody: p.closingBody,
      cover: { _type: "image", alt: p.coverAlt, asset: { _type: "reference", _ref: coverId } },
      gallery,
    });
    console.log(`✓ project ${p.slug} (${1 + p.gallery.length} photos)`);
  }

  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    phones: site.phones.map((p) => p.display),
    whatsapp: "+234 906 070 4168",
    email: site.email,
    address: site.address,
    social: site.social.map((s, i) => ({ _key: key(i), platform: s.label, url: s.href })),
  });
  console.log("✓ site settings");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
