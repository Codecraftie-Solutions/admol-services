import "server-only";
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, Geometry } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";
import countries from "world-atlas/countries-50m.json";

export const MAP_WIDTH = 480;
export const MAP_HEIGHT = 400;
const PAD = 16;

const NIGERIA_ID = "566"; // ISO 3166-1 numeric

const topo = countries as unknown as Topology<{ countries: GeometryCollection }>;
const all = feature(topo, topo.objects.countries) as unknown as { features: Feature<Geometry>[] };
const nigeria = all.features.find((f) => String(f.id) === NIGERIA_ID);
if (!nigeria) throw new Error("Nigeria not found in world-atlas data");

const projection = geoMercator().fitExtent(
  [
    [PAD, PAD],
    [MAP_WIDTH - PAD, MAP_HEIGHT - PAD],
  ],
  nigeria,
);

/** SVG path for Nigeria's outline, computed at build time from Natural Earth data. */
export const nigeriaPath = geoPath(projection)(nigeria) ?? "";

/** Projects a latitude/longitude into the map's SVG coordinate space. */
export function project(lat: number, lng: number) {
  const p = projection([lng, lat]);
  if (!p) throw new Error(`Cannot project ${lat}, ${lng}`);
  return { x: Math.round(p[0] * 10) / 10, y: Math.round(p[1] * 10) / 10 };
}
