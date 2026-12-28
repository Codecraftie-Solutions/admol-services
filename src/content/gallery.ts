export type GalleryImage = {
  src: string;
  alt: string;
  /** Location as recorded by the GPS camera stamp, when known. */
  location?: string;
  caption?: string;
};

/**
 * Field photographs from Admoltech sites. Locations come from the GPS-camera
 * stamps on the original images.
 */
export const fieldGallery: GalleryImage[] = [
  { src: "/images/field/makurdi-community-site.jpg", alt: "Admoltech team at a community site in Makurdi", location: "Makurdi, Benue", caption: "Community site engagement" },
  { src: "/images/field/makurdi-pole-delivery.jpg", alt: "Street-light pole and panel being handled on site", location: "Makurdi, Benue", caption: "Pole and panel delivery" },
  { src: "/images/field/faggo-solar-panels.jpg", alt: "Solar panels staged in rows before installation", location: "Faggo, Bauchi", caption: "Panel staging" },
  { src: "/images/field/galma-poles.jpg", alt: "Galvanised street-light poles delivered to site", location: "Galma, Kaduna", caption: "Galvanised poles on site" },
  { src: "/images/field/fanshanu-canoe-transport.jpg", alt: "Boxed light units and steel rebar loaded in a canoe", location: "Fanshanu, Kaduna", caption: "Materials crossing the river by canoe" },
  { src: "/images/field/esa-oke-pole-foundation.jpg", alt: "Concrete foundation for a street-light pole", location: "Esa Oke, Osun", caption: "Pole foundation" },
  { src: "/images/field/ipetumodu-foundation-dig.jpg", alt: "Workers excavating a pole foundation", location: "Ipetumodu, Osun", caption: "Foundation excavation" },
  { src: "/images/field/bridge-street-lights.webp", alt: "Solar street lights installed along a bridge", caption: "Bridge lighting" },
  { src: "/images/field/bridge-street-light-install.jpg", alt: "Technician installing a solar light on a bridge parapet", caption: "Bridge installation" },
  { src: "/images/field/site-planning.jpg", alt: "Admoltech engineer measuring a bridge parapet", caption: "Planning for the project" },
  { src: "/images/field/estate-street-lights.jpg", alt: "Solar street lights along an estate road", caption: "Estate road lighting" },
  { src: "/images/field/community-street-lights-night.jpg", alt: "Community street lit at night by solar lights", caption: "Community lighting at night" },
  { src: "/images/field/road-street-lights-night.jpg", alt: "Road lined with solar street lights at night", caption: "Road lighting at night" },
  { src: "/images/field/rooftop-solar-building.jpg", alt: "Building with rooftop solar and a solar street light", caption: "Rooftop solar and site lighting" },
  { src: "/images/field/equipment-delivery.jpg", alt: "Boxed equipment stacked for delivery", caption: "Equipment ready for dispatch" },
];

export const serviceGalleries: Record<string, GalleryImage[]> = {
  "solar-street-light-installation-abuja": [
    { src: "/images/field/osogbo-street-lights-night-3.jpg", alt: "Admol Solar street lights at night in Osogbo", location: "Osogbo, Osun" },
    { src: "/images/field/lugbe-street-lights-night.jpg", alt: "Solar street lights at night in Lugbe", location: "Lugbe, FCT" },
    { src: "/images/field/bridge-street-lights.webp", alt: "Solar street lights along a bridge" },
    { src: "/images/products/admol-solar-street-light-units.jpg", alt: "Admol Solar all-in-one street-light units", caption: "Admol Solar luminaires" },
    { src: "/images/products/admol-solar-street-light-units-2.jpg", alt: "Admol Solar street-light units unboxed", caption: "Units ready for installation" },
    { src: "/images/services/solar-street-light-install.jpg", alt: "Solar street light mounted on a pole" },
    { src: "/images/services/solar-street-light-2.jpg", alt: "Solar street light against a clear sky" },
    { src: "/images/field/fanshanu-canoe-transport.jpg", alt: "Boxed light units and steel rebar loaded in a canoe", location: "Fanshanu, Kaduna" },
  ],
  "inverter-installation-abuja": [
    { src: "/images/inverters/hybrid-inverter-lithium.jpg", alt: "Hybrid inverter with lithium battery and charge controller", caption: "Hybrid inverter and lithium battery" },
    { src: "/images/inverters/inverter-battery-install.jpg", alt: "Inverter with battery bank and changeover", caption: "Home inverter and battery bank" },
    { src: "/images/inverters/grid-tie-inverter.jpg", alt: "Wall-mounted solar inverter with isolator", caption: "Solar inverter with isolator" },
    { src: "/images/inverters/inverter-bank.jpg", alt: "Bank of inverters and batteries in an equipment room", caption: "Multi-inverter power room" },
    { src: "/images/inverters/rooftop-solar-install.jpg", alt: "Technicians installing rooftop solar panels", caption: "Rooftop solar charging" },
    { src: "/images/projects/kano-inverter-room.jpeg", alt: "Power-conversion room at the Kano solar site", location: "Tudun Wada, Kano" },
  ],
  "solar-powered-boreholes-abuja": [
    { src: "/images/projects/dushekoro-borehole.jpeg", alt: "Elevated water tank at the Dushekoro borehole", location: "Dushekoro, FCT" },
    { src: "/images/services/solar-powered-borehole.jpg", alt: "Elevated water-storage structure" },
    { src: "/images/field/ground-mount-solar-array.jpg", alt: "Ground-mounted solar array" },
    { src: "/images/field/solar-panel-handling.jpg", alt: "Technicians handling solar panels on site" },
  ],
  "cctv-installation-abuja": [
    { src: "/images/services/cctv-camera-setup.jpg", alt: "Range of CCTV security cameras" },
    { src: "/images/products/solar-cctv-camera.jpg", alt: "Solar-powered dual-lens PTZ camera", caption: "Solar-powered PTZ camera" },
    { src: "/images/products/solar-cctv-camera-white.jpg", alt: "Solar-powered outdoor PTZ camera", caption: "Off-grid outdoor camera" },
    { src: "/images/projects/kubwa-billboard.jpeg", alt: "Admoltech billboard in Kubwa advertising CCTV and solar services", location: "Kubwa, FCT" },
  ],
  "road-construction-abuja": [
    { src: "/images/projects/essien-udim-road-1.jpeg", alt: "Finished asphalt road", location: "Essien Udim, Akwa Ibom" },
    { src: "/images/projects/essien-udim-road-3.jpeg", alt: "Road compaction", location: "Essien Udim, Akwa Ibom" },
    { src: "/images/projects/essien-udim-drainage.jpeg", alt: "Concrete drainage channel", location: "Essien Udim, Akwa Ibom" },
    { src: "/images/projects/essien-udim-culvert.jpeg", alt: "Precast culvert being lifted into place", location: "Essien Udim, Akwa Ibom" },
    { src: "/images/services/road-construction.jpg", alt: "Road rollers compacting asphalt" },
  ],
  "general-contracting-abuja": [
    { src: "/images/field/site-planning.jpg", alt: "Admoltech engineer measuring on site", caption: "Planning for the project" },
    { src: "/images/field/equipment-delivery.jpg", alt: "Boxed equipment stacked for delivery", caption: "Procurement and dispatch" },
    { src: "/images/field/galma-poles.jpg", alt: "Galvanised poles delivered to site", location: "Galma, Kaduna" },
    { src: "/images/field/rooftop-solar-building.jpg", alt: "Building with rooftop solar" },
    { src: "/images/projects/ife-electrical-1.jpeg", alt: "Electrical works on a distribution pole", location: "Ife, Osun" },
    { src: "/images/services/general-contracting.jpg", alt: "Building under construction" },
  ],
};

/** States with GPS-documented Admoltech field work. */
export const documentedStates = [
  "FCT",
  "Kano",
  "Kaduna",
  "Bauchi",
  "Benue",
  "Osun",
  "Akwa Ibom",
];
