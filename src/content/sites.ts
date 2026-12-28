import type { Geo } from "@/components/ui/geo-tag";

/**
 * Places Admoltech crews have worked, read from the GPS-camera stamps on site photos.
 * Coordinates are included only where the stamp is legible.
 */
export type Site = { place: string; state: string; geo?: Geo };

/** Static list (includes the original project sites); used as the fallback. */
export const sites: Site[] = [
  { place: "Tudun Wada", state: "Kano", geo: { lat: 11.260115, lng: 8.565181, date: "2025-02-10" } },
  { place: "Osogbo", state: "Osun", geo: { lat: 7.791036, lng: 4.550939, date: "2023-09-15" } },
  { place: "Lugbe", state: "FCT", geo: { lat: 8.966591, lng: 7.346495, date: "2023-11-08" } },
  { place: "Essien Udim", state: "Akwa Ibom", geo: { lat: 5.124346, lng: 7.693046, date: "2025-07-22" } },
  { place: "Ife", state: "Osun", geo: { lat: 7.506002, lng: 4.500888, date: "2025-01-23" } },
  { place: "Dushekoro", state: "FCT", geo: { lat: 9.129316, lng: 7.370008, date: "2026-07-30" } },
  { place: "Esa Oke", state: "Osun", geo: { lat: 7.753458, lng: 4.891902, date: "2024-05-03" } },
  { place: "Ipetumodu", state: "Osun", geo: { lat: 7.479654, lng: 4.40326, date: "2024-07-29" } },
  { place: "Makurdi", state: "Benue" },
  { place: "Faggo", state: "Bauchi" },
  { place: "Galma", state: "Kaduna" },
  { place: "Fanshanu", state: "Kaduna" },
  { place: "Kubwa", state: "FCT", geo: { lat: 9.135858, lng: 7.365283, date: "2026-08-12" } },
];

/** Turns "Tudun Wada, Kano" into { place, state }. */
export function splitLocation(location: string) {
  const [place, ...rest] = location.split(",");
  return { place: place.trim(), state: rest.join(",").trim() };
}

/**
 * Every recorded site: one per project (from the CMS when available), plus field sites that
 * aren't written up as projects. De-duplicated by place.
 */
export function buildSites(projects: { location: string; geo: Geo }[]): Site[] {
  const fromProjects = projects.map((p) => ({ ...splitLocation(p.location), geo: p.geo }));
  const seen = new Set(fromProjects.map((s) => s.place.toLowerCase()));
  return [...fromProjects, ...sites.filter((s) => !seen.has(s.place.toLowerCase()))];
}

/** Unique states across all sites, in first-seen order. */
export function buildStates(all: Site[]) {
  return [...new Set(all.map((s) => s.state))];
}
