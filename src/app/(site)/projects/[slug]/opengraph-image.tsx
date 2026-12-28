import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { getProject, projects } from "@/content/projects";

export const alt = "Admoltech project";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug) ?? projects[0];
  return renderOgImage({
    eyebrow: `${p.category} · ${p.location}`,
    title: p.headline,
    photo: p.cover,
    coords: `${p.geo.lat.toFixed(4)}°N ${p.geo.lng.toFixed(4)}°E`,
  });
}
