export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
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
    title: "Solar PV Installation",
    category: "Solar Energy",
    location: "Tudun Wada, Kano",
    summary: "Ground-mounted solar PV arrays with dedicated power-conversion equipment.",
    metaDescription:
      "See documented Admoltech work on a ground-mounted solar PV installation with panel arrays and power-conversion equipment in Tudun Wada, Kano.",
    headline: "Ground-mounted solar energy installation in Tudun Wada",
    facts: [
      { label: "Location", value: "Tudun Wada, Kano" },
      { label: "Project type", value: "Ground-mounted solar PV" },
      { label: "Work shown", value: "PV arrays and mounting structures" },
      { label: "Power equipment", value: "Inverter and conversion units" },
      { label: "Delivery", value: "Installation and site coordination" },
      { label: "Sector", value: "Solar energy infrastructure" },
    ],
    overview:
      "These photographs document Admoltech Services Ltd. field work on a ground-mounted solar energy installation in Tudun Wada, Kano. The visible project scope includes multiple photovoltaic module rows, galvanized mounting structures, cable containment and dedicated power-conversion equipment.",
    scopeTitle: "Coordinated solar installation work",
    scopeBody:
      "Large solar sites require careful alignment between the array field, mounting system, electrical routing and conversion equipment. The documented work shows these elements brought together within one coordinated installation environment.",
    scope: [
      "Ground-mounted photovoltaic module arrays",
      "Galvanized structural supports and foundations",
      "Organized cable containment between array rows",
      "Dedicated inverter and power-conversion equipment",
    ],
    closingTitle: "Documented field delivery",
    closingBody:
      "The project imagery provides a direct record of Admoltech's solar installation capability—from the outdoor PV field and support structures to the enclosed electrical conversion equipment.",
    cover: "/images/projects/kano-solar-aerial.jpg",
    coverAlt: "Aerial view of the ground-mounted solar PV field in Tudun Wada, Kano",
    gallery: [
      { src: "/images/projects/kano-solar-hero.jpeg", alt: "Solar PV arrays and mounting structures" },
      { src: "/images/projects/kano-solar-panels.jpeg", alt: "Rows of solar PV modules" },
      { src: "/images/projects/kano-inverter-room.jpeg", alt: "Inverter and power-conversion room" },
      { src: "/images/projects/kano-solar-panels-2.jpeg", alt: "Solar PV modules and mounting structures" },
      { src: "/images/projects/kano-solar-panels-3.jpeg", alt: "PV module rows across the site" },
    ],
    service: "inverter-installation-abuja",
  },
  {
    slug: "solar-street-lights-osogbo",
    title: "Solar Street Lights",
    category: "Street Lighting",
    location: "Osogbo, Osun",
    summary: "Residential street lighting along GRA Lane and Femi Adefila Crescent.",
    metaDescription:
      "See documented Admoltech solar street-light installation in Osogbo, Osun — pole erection, panel staging and night-time lighting along residential streets.",
    headline: "Residential solar street lighting in Osogbo",
    facts: [
      { label: "Location", value: "Osogbo, Osun" },
      { label: "Project type", value: "Solar street lighting" },
      { label: "Work shown", value: "Pole erection and luminaire installation" },
      { label: "Documented", value: "September 2023" },
      { label: "Delivery", value: "Supply, installation and commissioning" },
      { label: "Sector", value: "Residential infrastructure" },
    ],
    overview:
      "These GPS-stamped photographs document Admoltech solar street-light work along GRA Lane and Femi Adefila Crescent in Osogbo, Osun. The record covers panel staging, pole erection by the field team and the completed lights operating after dark.",
    scopeTitle: "From staging to night-time operation",
    scopeBody:
      "Street-light installation brings together the lighting layout, pole foundations, panel orientation and battery autonomy. The images follow that sequence from equipment on site to finished, working lights.",
    scope: [
      "Solar panels staged and checked on site",
      "Pole erection and luminaire mounting",
      "Installation along residential streets and frontages",
      "Night-time operation verified after commissioning",
    ],
    closingTitle: "Day and night record",
    closingBody:
      "Daytime and night-time photographs of the same streets show the completed installation and the lighting coverage it provides.",
    cover: "/images/field/osogbo-cover.jpg",
    coverAlt: "Solar street lights illuminating a residential street in Osogbo at night",
    gallery: [
      { src: "/images/field/osogbo-street-lights-day.jpg", alt: "Solar street lights along a residential street in daylight" },
      { src: "/images/field/osogbo-street-lights-night-3.jpg", alt: "The same street lit at night" },
      { src: "/images/field/osogbo-pole-installation.jpg", alt: "Field team erecting a street-light pole" },
      { src: "/images/field/osogbo-solar-panels.jpg", alt: "Solar panels staged on site before installation" },
      { src: "/images/field/osogbo-street-lights-night.jpg", alt: "Street lights on GRA Lane at night" },
      { src: "/images/field/osogbo-street-lights-night-2.jpg", alt: "Street lights outside a residential frontage at night" },
    ],
    service: "solar-street-light-installation-abuja",
  },
  {
    slug: "solar-street-lights-lugbe",
    title: "Solar Street Lights",
    category: "Street Lighting",
    location: "Lugbe, FCT",
    summary: "Estate street lighting documented by day and after dark.",
    metaDescription:
      "See documented Admoltech solar street-light installation in Lugbe, Federal Capital Territory, photographed by day and at night.",
    headline: "Estate solar street lighting in Lugbe",
    facts: [
      { label: "Location", value: "Lugbe, FCT" },
      { label: "Project type", value: "Solar street lighting" },
      { label: "Work shown", value: "Completed pole-mounted lights" },
      { label: "Documented", value: "August 2023" },
      { label: "Delivery", value: "Supply and installation" },
      { label: "Sector", value: "Estate infrastructure" },
    ],
    overview:
      "These GPS-stamped photographs document completed Admoltech solar street lights in Lugbe, Federal Capital Territory, recorded in daylight and again after dark along the same stretch.",
    scopeTitle: "Lighting that works without the grid",
    scopeBody:
      "Each light combines its own panel, battery and luminaire, so the installation operates independently of grid supply along estate roads and boundary walls.",
    scope: [
      "Pole-mounted all-in-one solar luminaires",
      "Placement along estate roads and boundaries",
      "Daytime charging, automatic night-time operation",
      "Installation and handover by the Admoltech team",
    ],
    closingTitle: "Day and night record",
    closingBody:
      "Paired day and night images show the installed lights and the coverage they deliver once the sun goes down.",
    cover: "/images/field/lugbe-cover.jpg",
    coverAlt: "Solar street lights lit at night in Lugbe, FCT",
    gallery: [
      { src: "/images/field/lugbe-street-lights-day.jpg", alt: "Solar street lights in Lugbe in daylight" },
      { src: "/images/field/lugbe-street-lights-night.jpg", alt: "The same lights operating at night" },
    ],
    service: "solar-street-light-installation-abuja",
  },
  {
    slug: "road-construction-essien-udim",
    title: "Road Construction",
    category: "Civil Infrastructure",
    location: "Essien Udim, Akwa Ibom",
    summary: "Asphalt paving, compaction and supporting drainage works.",
    metaDescription:
      "See documented Admoltech asphalt paving, road compaction and supporting civil works in Essien Udim, Akwa Ibom.",
    headline: "Asphalt paving and civil works in Essien Udim",
    facts: [
      { label: "Location", value: "Essien Udim, Akwa Ibom" },
      { label: "Project type", value: "Road construction" },
      { label: "Work shown", value: "Asphalt paving and compaction" },
      { label: "Supporting works", value: "Drainage and roadside infrastructure" },
      { label: "Delivery", value: "Field execution and site coordination" },
      { label: "Sector", value: "Transport infrastructure" },
    ],
    overview:
      "These photographs document Admoltech field work on a road project in Essien Udim, Akwa Ibom. The visible work includes pavement preparation, asphalt placement, compaction and supporting concrete infrastructure.",
    scopeTitle: "Coordinated road delivery",
    scopeBody:
      "Successful road construction depends on consistent preparation, material placement and compaction across the work area, supported by suitable drainage and roadside structures.",
    scope: [
      "Pavement preparation and asphalt placement",
      "Compaction and surface finishing",
      "Supporting drainage and concrete works",
      "Field coordination around active site conditions",
    ],
    closingTitle: "Documented field work",
    closingBody:
      "The images provide a direct record of road surfacing and supporting civil works carried out under real field conditions.",
    cover: "/images/projects/essien-udim-road-2.jpeg",
    coverAlt: "Asphalt paving on the Essien Udim road project",
    gallery: [
      { src: "/images/projects/essien-udim-road-1.jpeg", alt: "Finished road surface in Essien Udim" },
      { src: "/images/projects/essien-udim-road-3.jpeg", alt: "Road compaction in progress" },
      { src: "/images/projects/essien-udim-drainage.jpeg", alt: "Concrete drainage channel" },
      { src: "/images/projects/essien-udim-culvert.jpeg", alt: "Precast culvert being placed" },
    ],
    service: "road-construction-abuja",
  },
  {
    slug: "electrical-installation-ife",
    title: "Electrical Installation",
    category: "Electrical",
    location: "Ife, Osun",
    summary: "Transformer, cable routing and distribution works.",
    metaDescription:
      "See documented Admoltech transformer, cable-routing and electrical distribution installation work in Ife, Osun.",
    headline: "Transformer and distribution works in Ife",
    facts: [
      { label: "Location", value: "Ife, Osun" },
      { label: "Project type", value: "Electrical installation" },
      { label: "Work shown", value: "Transformer and distribution equipment" },
      { label: "Cable works", value: "Routing and connection infrastructure" },
      { label: "Delivery", value: "Installation and site coordination" },
      { label: "Sector", value: "Electrical infrastructure" },
    ],
    overview:
      "These photographs document Admoltech electrical field work in Ife, Osun. The visible scope includes transformer equipment, distribution structures and organized cable installation.",
    scopeTitle: "Coordinated electrical installation",
    scopeBody:
      "Electrical infrastructure requires careful alignment between equipment positioning, structural supports, cable routing and safe field execution.",
    scope: [
      "Transformer and distribution equipment installation",
      "Electrical cable routing and connection works",
      "Concrete-pole distribution infrastructure",
      "Field coordination and installation support",
    ],
    closingTitle: "Documented field work",
    closingBody:
      "The project imagery records practical electrical delivery from distribution structures and cabling through transformer installation.",
    cover: "/images/projects/ife-transformer.jpeg",
    coverAlt: "Transformer installation in Ife, Osun",
    gallery: [
      { src: "/images/projects/ife-electrical-1.jpeg", alt: "Technician working on a distribution pole" },
      { src: "/images/projects/ife-electrical-2.jpeg", alt: "Cable routing at the distribution structure" },
    ],
    service: "general-contracting-abuja",
  },
  {
    slug: "solar-borehole-dushekoro",
    title: "Solar-Powered Borehole",
    category: "Water",
    location: "Dushekoro, FCT",
    summary: "Elevated water storage and solar pumping infrastructure.",
    metaDescription:
      "See documented Admoltech solar-powered borehole, elevated water storage and pumping infrastructure in Dushekoro, FCT.",
    headline: "Solar-powered water infrastructure in Dushekoro",
    facts: [
      { label: "Location", value: "Dushekoro, FCT" },
      { label: "Project type", value: "Solar-powered borehole" },
      { label: "Work shown", value: "Elevated water-storage structure" },
      { label: "Water system", value: "Storage and distribution infrastructure" },
      { label: "Delivery", value: "Installation and site coordination" },
      { label: "Sector", value: "Water infrastructure" },
    ],
    overview:
      "This photograph documents Admoltech field work on water infrastructure in Dushekoro, FCT. The visible project includes an elevated storage tank and the supporting structure used to provide practical water storage and distribution.",
    scopeTitle: "Integrated water infrastructure",
    scopeBody:
      "Solar-powered borehole projects bring together pumping, storage, support structures and distribution planning around the water requirement of the site.",
    scope: [
      "Solar-compatible borehole pumping infrastructure",
      "Elevated water-storage tank installation",
      "Structural support and site coordination",
      "Practical water-access planning for the location",
    ],
    closingTitle: "Documented field delivery",
    closingBody:
      "The project image provides a direct record of the completed elevated storage structure within its operating site environment.",
    cover: "/images/projects/dushekoro-borehole.jpeg",
    coverAlt: "Elevated water tank at the Dushekoro solar borehole",
    gallery: [],
    service: "solar-powered-boreholes-abuja",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
