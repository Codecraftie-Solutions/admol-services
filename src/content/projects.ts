import type { Geo } from "@/components/ui/geo-tag";

export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
  /** From the GPS-camera stamp on the site photos. */
  geo: Geo;
  summary: string;
  metaDescription: string;
  headline: string;
  facts: { label: string; value: string }[];
  overview: string;
  scopeTitle: string;
  scopeBody: string;
  scope: string[];
  closingTitle: string;
  closingBody: string;
  cover: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
  service: string;
};

export const projects: Project[] = [
  {
    slug: "solar-pv-tudun-wada-kano",
    title: "Ground-mounted solar PV",
    category: "Solar energy",
    location: "Tudun Wada, Kano",
    geo: { lat: 11.260115, lng: 8.565181, date: "2025-02-10" },
    summary: "Rows of PV modules on galvanised frames, cabled back to a dedicated inverter room.",
    metaDescription:
      "Admoltech's ground-mounted solar PV installation in Tudun Wada, Kano: PV module rows, galvanised mounting frames, cable runs and an inverter room.",
    headline: "A ground-mounted solar field in Tudun Wada",
    facts: [
      { label: "Location", value: "Tudun Wada, Kano" },
      { label: "System", value: "Ground-mounted solar PV" },
      { label: "Structures", value: "Galvanised mounting frames" },
      { label: "Power room", value: "Inverters and conversion units" },
      { label: "Photographed", value: "February 2025" },
      { label: "Our role", value: "Installation and site supervision" },
    ],
    overview:
      "A fenced field of PV module rows in Tudun Wada, mounted on galvanised steel frames and cabled to a separate room of inverters and conversion equipment. The aerial shot shows the layout; the ground photos show the frames, cable trays and power room up close.",
    scopeTitle: "What a solar field involves",
    scopeBody:
      "The array, the frames, the cable runs between rows and the power room all have to line up. Frames are set out and fixed first, modules go on in rows, and every string is cabled back to the conversion equipment before anything is switched on.",
    scope: [
      "PV modules installed in rows across the field",
      "Galvanised steel frames and foundations",
      "Cable trays running between the rows",
      "Inverter and conversion room fitted out",
    ],
    closingTitle: "From the air and on the ground",
    closingBody: "The aerial view, the module rows, and the inverter room at the end of the cable runs.",
    cover: "/images/projects/kano-solar-aerial.jpg",
    coverAlt: "Aerial view of the ground-mounted solar PV field in Tudun Wada, Kano",
    gallery: [
      { src: "/images/projects/kano-solar-hero.jpeg", alt: "PV module rows on galvanised frames" },
      { src: "/images/projects/kano-solar-panels.jpeg", alt: "Rows of solar PV modules" },
      { src: "/images/projects/kano-inverter-room.jpeg", alt: "Inverter and conversion room" },
      { src: "/images/projects/kano-solar-panels-2.jpeg", alt: "Modules and mounting frames" },
      { src: "/images/projects/kano-solar-panels-3.jpeg", alt: "Module rows across the site" },
    ],
    service: "inverter-installation-abuja",
  },
  {
    slug: "solar-street-lights-osogbo",
    title: "Solar street lights",
    category: "Street lighting",
    location: "Osogbo, Osun",
    geo: { lat: 7.791036, lng: 4.550939, date: "2023-09-15" },
    summary: "Street lights along GRA Lane and Femi Adefila Crescent, photographed by day and after dark.",
    metaDescription:
      "Admoltech solar street lights in Osogbo, Osun: panels staged on site, poles raised by hand, and the finished lights working at night along GRA Lane.",
    headline: "Lighting up GRA Lane in Osogbo",
    facts: [
      { label: "Location", value: "Osogbo, Osun" },
      { label: "Streets", value: "GRA Lane, Femi Adefila Crescent" },
      { label: "System", value: "Solar street lights" },
      { label: "Photographed", value: "September 2023" },
      { label: "Our role", value: "Supply, installation, commissioning" },
      { label: "Setting", value: "Residential streets" },
    ],
    overview:
      "In September 2023 our crew lit two residential streets in Osogbo. The photos follow the job in order: panels lined up against a fence, the team walking a pole upright on the road, and the same streets that night with every light working.",
    scopeTitle: "Raising the poles",
    scopeBody:
      "Each light is self-contained: its own panel, battery and lamp on a single pole. The poles went up by hand, one at a time, on positions set out along the road edge so the pools of light overlap.",
    scope: [
      "Panels checked and staged before installation",
      "Poles raised by hand and plumbed",
      "Lights spaced along both streets",
      "Night check after commissioning",
    ],
    closingTitle: "Same street, day and night",
    closingBody: "Compare the daytime and night-time shots of the same stretch of road.",
    cover: "/images/field/osogbo-cover.jpg",
    coverAlt: "Solar street lights on a residential street in Osogbo at night",
    gallery: [
      { src: "/images/field/osogbo-street-lights-day.jpg", alt: "The street in daylight with lights installed" },
      { src: "/images/field/osogbo-street-lights-night-3.jpg", alt: "The same street at night" },
      { src: "/images/field/osogbo-pole-installation.jpg", alt: "Crew raising a street-light pole" },
      { src: "/images/field/osogbo-solar-panels.jpg", alt: "Panels staged against a fence before installation" },
      { src: "/images/field/osogbo-street-lights-night.jpg", alt: "GRA Lane lit at night" },
      { src: "/images/field/osogbo-street-lights-night-2.jpg", alt: "Lights outside a residential frontage at night" },
    ],
    service: "solar-street-light-installation-abuja",
  },
  {
    slug: "solar-street-lights-lugbe",
    title: "Solar street lights",
    category: "Street lighting",
    location: "Lugbe, FCT",
    geo: { lat: 8.966591, lng: 7.346495, date: "2023-11-08" },
    summary: "Lights along an estate boundary in Lugbe, no grid connection needed.",
    metaDescription:
      "Admoltech solar street lights in Lugbe, Abuja, photographed in daylight and again at night along an estate boundary road.",
    headline: "Estate lighting in Lugbe",
    facts: [
      { label: "Location", value: "Lugbe, FCT" },
      { label: "System", value: "All-in-one solar street lights" },
      { label: "Setting", value: "Estate boundary and access road" },
      { label: "Photographed", value: "November 2023" },
      { label: "Our role", value: "Supply and installation" },
      { label: "Grid connection", value: "None needed" },
    ],
    overview:
      "A row of all-in-one solar lights along an estate boundary in Lugbe, Abuja. We photographed the same stretch in the afternoon and again after dark, so you can see exactly what the lights cover.",
    scopeTitle: "No cables to the grid",
    scopeBody:
      "Each unit charges from its own panel during the day and switches on at dusk. Nothing is trenched back to a supply point, which keeps the job quick and the running cost at zero.",
    scope: [
      "All-in-one solar luminaires on steel poles",
      "Placed along the boundary and access road",
      "Automatic dusk-to-dawn operation",
      "Installed and handed over by our crew",
    ],
    closingTitle: "Afternoon and night",
    closingBody: "Two photos of the same road: one in the afternoon, one after dark.",
    cover: "/images/field/lugbe-cover.jpg",
    coverAlt: "Solar street lights lit at night in Lugbe, FCT",
    gallery: [
      { src: "/images/field/lugbe-street-lights-day.jpg", alt: "Lights along the estate boundary in daylight" },
      { src: "/images/field/lugbe-street-lights-night.jpg", alt: "The same lights at night" },
    ],
    service: "solar-street-light-installation-abuja",
  },
  {
    slug: "road-construction-essien-udim",
    title: "Asphalt road",
    category: "Civil works",
    location: "Essien Udim, Akwa Ibom",
    geo: { lat: 5.124346, lng: 7.693046, date: "2025-07-22" },
    summary: "Asphalt laid and rolled, with concrete drains and a precast culvert.",
    metaDescription:
      "Admoltech road construction in Essien Udim, Akwa Ibom: asphalt paving, rolling, concrete drainage and a precast culvert set by crane.",
    headline: "Asphalt and drainage in Essien Udim",
    facts: [
      { label: "Location", value: "Essien Udim, Akwa Ibom" },
      { label: "Surface", value: "Asphalt" },
      { label: "Drainage", value: "Concrete side drain, precast culvert" },
      { label: "Photographed", value: "July 2025" },
      { label: "Our role", value: "Site execution" },
      { label: "Setting", value: "Rural access road" },
    ],
    overview:
      "A rural road in Essien Udim, Akwa Ibom, taken from a graded base to a finished asphalt surface. Alongside the paving we built a concrete side drain and set a precast culvert by crane where the road crosses a water path.",
    scopeTitle: "Water is what ruins roads",
    scopeBody:
      "Asphalt fails when water sits under it. So the drain and culvert went in with the paving, not after it, and the surface was rolled while it was still hot enough to compact properly.",
    scope: [
      "Asphalt laid over the prepared base",
      "Rolled and finished to the edges",
      "Concrete side drain built along the road",
      "Precast culvert lifted in by crane",
    ],
    closingTitle: "Paving day to finished road",
    closingBody: "The paver at work, the roller behind it, the drain and the culvert lift.",
    cover: "/images/projects/essien-udim-road-2.jpeg",
    coverAlt: "Asphalt paving on the Essien Udim road",
    gallery: [
      { src: "/images/projects/essien-udim-road-1.jpeg", alt: "Finished road surface" },
      { src: "/images/projects/essien-udim-road-3.jpeg", alt: "Roller compacting the asphalt" },
      { src: "/images/projects/essien-udim-drainage.jpeg", alt: "Concrete side drain" },
      { src: "/images/projects/essien-udim-culvert.jpeg", alt: "Precast culvert being lifted into place" },
    ],
    service: "road-construction-abuja",
  },
  {
    slug: "electrical-installation-ife",
    title: "Transformer installation",
    category: "Electrical",
    location: "Ife, Osun",
    geo: { lat: 7.506002, lng: 4.500888, date: "2025-01-23" },
    summary: "A pole-mounted transformer, distribution cabling and concrete poles.",
    metaDescription:
      "Admoltech electrical installation in Ife, Osun: a pole-mounted transformer, concrete distribution poles and cable routing.",
    headline: "A pole-mounted transformer in Ife",
    facts: [
      { label: "Location", value: "Ife, Osun" },
      { label: "Equipment", value: "Pole-mounted transformer" },
      { label: "Structures", value: "Concrete distribution poles" },
      { label: "Photographed", value: "January 2025" },
      { label: "Our role", value: "Installation" },
      { label: "Setting", value: "Residential estate" },
    ],
    overview:
      "Our electrical crew mounted a transformer on concrete poles at a residential estate in Ife, then ran and connected the distribution cabling. The photos show the climb, the cabling at the pole base and the transformer in its final position.",
    scopeTitle: "Working at height",
    scopeBody:
      "Transformer work happens on ladders and poles, close to live equipment, so the lift and the cable routes are planned on the ground first.",
    scope: [
      "Transformer mounted on concrete poles",
      "Distribution cables routed and connected",
      "Pole structure assembled on site",
      "Final checks before handover",
    ],
    closingTitle: "On the pole",
    closingBody: "The transformer going up, and the cabling below it.",
    cover: "/images/projects/ife-transformer.jpeg",
    coverAlt: "Crew installing a pole-mounted transformer in Ife, Osun",
    gallery: [
      { src: "/images/projects/ife-electrical-1.jpeg", alt: "Technician on a distribution pole" },
      { src: "/images/projects/ife-electrical-2.jpeg", alt: "Cabling at the base of the pole" },
    ],
    service: "general-contracting-abuja",
  },
  {
    slug: "solar-borehole-dushekoro",
    title: "Solar-powered borehole",
    category: "Water",
    location: "Dushekoro, FCT",
    geo: { lat: 9.129316, lng: 7.370008, date: "2026-07-30" },
    summary: "A raised steel tank stand and storage for a solar-pumped borehole.",
    metaDescription:
      "Admoltech solar-powered borehole in Dushekoro, Abuja: an elevated steel tank stand and water storage fed by solar pumping.",
    headline: "A solar borehole and tank stand in Dushekoro",
    facts: [
      { label: "Location", value: "Dushekoro, FCT" },
      { label: "System", value: "Solar-powered borehole" },
      { label: "Storage", value: "Tanks on a raised steel stand" },
      { label: "Photographed", value: "July 2026" },
      { label: "Our role", value: "Installation" },
      { label: "Water supply", value: "Gravity feed from storage" },
    ],
    overview:
      "A solar-pumped borehole in Dushekoro, on the edge of Abuja. Water is pumped during daylight into tanks on a raised steel stand, so it can flow down by gravity to wherever it's needed, day or night.",
    scopeTitle: "Why the tank sits up high",
    scopeBody:
      "Solar pumps only run while the sun is up. Lifting the storage gives the system gravity pressure for the evening and the morning, without a second pump or a generator.",
    scope: [
      "Borehole pump on solar power",
      "Steel tank stand erected on site",
      "Storage tanks fitted on the stand",
      "Gravity feed to the outlet",
    ],
    closingTitle: "The finished stand",
    closingBody: "The tank stand next to the pump house.",
    cover: "/images/projects/dushekoro-borehole.jpeg",
    coverAlt: "Raised water tank stand at the Dushekoro solar borehole",
    gallery: [],
    service: "solar-powered-boreholes-abuja",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
