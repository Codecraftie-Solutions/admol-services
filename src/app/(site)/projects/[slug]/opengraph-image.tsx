import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { getProjects } from "@/sanity/projects";

export const alt = "Admoltech project";
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getProjects();
  const p = projects.find((x) => x.slug === slug) ?? projects[0];
  return renderOgImage({
    eyebrow: `${p.category} · ${p.location}`,
    title: p.headline,
    photo: p.cover,
    coords: `${p.geo.lat.toFixed(4)}°N ${p.geo.lng.toFixed(4)}°E`,
  });
}
