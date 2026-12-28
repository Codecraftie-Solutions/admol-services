import { MAP_HEIGHT, MAP_WIDTH, nigeriaPath, project } from "@/lib/nigeria-map";
import { SiteMapView, type MapPoint } from "./site-map-view";
import type { Site } from "@/content/sites";
import { getProjects, getSitesAndStates } from "@/sanity/projects";

function fmt(lat: number, lng: number) {
  return `${lat.toFixed(4)}°N ${lng.toFixed(4)}°E`;
}

/** Context dots for every GPS-stamped site except the ones shown as pins. */
function contextPoints(sites: Site[], exclude: { lat: number; lng: number }[]): MapPoint[] {
  return sites
    .filter((s) => s.geo && !exclude.some((e) => e.lat === s.geo!.lat && e.lng === s.geo!.lng))
    .map((s) => ({ ...project(s.geo!.lat, s.geo!.lng), label: `${s.place}, ${s.state}` }));
}

/** Map for one project: its pin, crosshair and coordinates, plus every other site as a dot. */
export async function ProjectSiteMap({ slug, className }: { slug: string; className?: string }) {
  const [projects, { sites }] = await Promise.all([getProjects(), getSitesAndStates()]);
  const p = projects.find((x) => x.slug === slug);
  if (!p) return null;
  const active: MapPoint[] = [
    { ...project(p.geo.lat, p.geo.lng), label: p.location, sublabel: fmt(p.geo.lat, p.geo.lng) },
  ];
  return (
    <SiteMapView
      outline={nigeriaPath}
      width={MAP_WIDTH}
      height={MAP_HEIGHT}
      points={contextPoints(sites, [p.geo])}
      active={active}
      crosshair
      className={className}
    />
  );
}

/** Overview map: a pin per project (linked), plus other recorded sites as dots. */
export async function ProjectsOverviewMap({ className }: { className?: string }) {
  const [projects, { sites }] = await Promise.all([getProjects(), getSitesAndStates()]);
  const active: MapPoint[] = projects.map((p) => ({
    ...project(p.geo.lat, p.geo.lng),
    label: p.location,
    sublabel: p.title,
    href: `/projects/${p.slug}`,
  }));
  return (
    <SiteMapView
      outline={nigeriaPath}
      width={MAP_WIDTH}
      height={MAP_HEIGHT}
      points={contextPoints(sites, projects.map((p) => p.geo))}
      active={active}
      className={className}
    />
  );
}
