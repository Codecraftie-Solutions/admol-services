import { cacheLife, cacheTag } from "next/cache";
import { defineQuery } from "next-sanity";
import { client, urlFor } from "./client";
import { projects as staticProjects, type Project } from "@/content/projects";
import { buildSites, buildStates } from "@/content/sites";

type Img = { asset: { _ref: string }; alt?: string; hotspot?: { x: number; y: number } };
type Raw = {
  slug: string;
  title: string;
  category: string;
  service: string;
  summary: string;
  metaDescription: string;
  place: string;
  state: string;
  latitude: number;
  longitude: number;
  photographed: string;
  headline: string;
  facts?: { label: string; value: string }[];
  overview: string;
  scopeTitle: string;
  scopeBody: string;
  scope?: string[];
  closingTitle: string;
  closingBody: string;
  cover: Img;
  gallery?: Img[];
};

const query = defineQuery(`
  *[_type == "project" && defined(slug.current) && defined(cover.asset)] | order(order asc, photographed desc){
    "slug": slug.current, title, category, service, summary, metaDescription,
    place, state, latitude, longitude, photographed,
    headline, facts, overview, scopeTitle, scopeBody, scope, closingTitle, closingBody,
    cover, gallery
  }
`);

function toProject(r: Raw): Project {
  return {
    slug: r.slug,
    title: r.title,
    category: r.category,
    location: `${r.place}, ${r.state}`,
    geo: { lat: r.latitude, lng: r.longitude, date: r.photographed },
    summary: r.summary,
    metaDescription: r.metaDescription,
    headline: r.headline,
    facts: r.facts ?? [],
    overview: r.overview,
    scopeTitle: r.scopeTitle,
    scopeBody: r.scopeBody,
    scope: r.scope ?? [],
    closingTitle: r.closingTitle,
    closingBody: r.closingBody,
    cover: urlFor(r.cover).width(2000).url(),
    coverAlt: r.cover.alt ?? r.headline,
    gallery: (r.gallery ?? [])
      .filter((g) => g?.asset)
      .map((g) => ({ src: urlFor(g).width(1600).url(), alt: g.alt ?? "" })),
    service: r.service,
  };
}

/** Projects from Sanity; the built-in six are used until the CMS has any (or if it's unreachable). */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("project");
  cacheLife("hours");
  if (!client) return staticProjects;
  try {
    const raw = await client.fetch<Raw[]>(query);
    return raw.length ? raw.map(toProject) : staticProjects;
  } catch (err) {
    console.error("[projects] Sanity fetch failed, using built-in projects", err);
    cacheLife("minutes");
    return staticProjects;
  }
}

export async function getProjectBySlug(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}

/** Sites and states derived from the current projects plus non-project field sites. */
export async function getSitesAndStates() {
  const all = buildSites(await getProjects());
  return { sites: all, states: buildStates(all) };
}
