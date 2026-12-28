export type ServiceStep = { title: string; body: string };

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  /** One-line summary used on cards and tabs. */
  summary: string;
  /** SEO */
  metaTitle: string;
  metaDescription: string;
  /** Detail page */
  headline: string;
  tagline: string;
  intro: string[];
  benefits: string[];
  approachTitle: string;
  approachIntro: string;
  steps: ServiceStep[];
  applicationsTitle: string;
  applications: string;
  ctaTitle: string;
  ctaBody: string;
  ctaLabel: string;
  /** Pre-filled WhatsApp message for this service's chat button. */
  whatsappMessage: string;
  image: string;
  imageAlt: string;
  related: string[];
};

export const services: Service[] = [
  {
    slug: "solar-street-light-installation-abuja",
    name: "Solar Street Lights",
    shortName: "Street lights",
    category: "Lighting",
    summary: "Self-powered lights for roads, estates, bridges and campuses. No trenching, no electricity bill.",
    metaTitle: "Solar Street Light Installation in Abuja",
    metaDescription:
      "Solar street lights for roads, estates, bridges and campuses in Abuja and across Nigeria. Site survey, pole foundations, installation and night testing.",
    headline: "Each light carries its own power station",
    tagline: "Panel, battery and lamp on one pole. Light from dusk to dawn, with nothing to connect to the grid.",
    intro: [
      "We have put up solar street lights on residential streets in Osogbo, an estate road in Lugbe, a bridge, and community roads in Benue, Kaduna and Bauchi. Most of the work happens before the first pole goes up: walking the road, marking positions, checking for shade from trees and buildings, and deciding how far apart the lights can sit.",
      "Because each unit is self-contained, nothing is trenched back to a supply point. That keeps installation fast and means the lights keep working when the grid doesn't.",
    ],
    benefits: ["Road walked and measured", "Pole positions and spacing", "Foundations cast on site", "Lights tested after dark"],
    approachTitle: "From survey to the first night",
    approachIntro: "A street-light job is mostly foundations and spacing. The lights themselves go up quickly.",
    steps: [
      {
        title: "Survey",
        body: "We walk the route, note obstructions and shade, and mark where each pole will stand.",
      },
      {
        title: "Foundations and poles",
        body: "Holes are dug and concrete bases cast. Once they've set, poles go up and the light heads are fitted.",
      },
      {
        title: "Night check",
        body: "We come back after dark to confirm every light switches on and the coverage matches the plan.",
      },
    ],
    applicationsTitle: "Where they make sense",
    applications:
      "Estate roads, access roads, campus walkways, car parks, bridges and community streets. Anywhere that needs light at night and has no reliable power line nearby.",
    ctaTitle: "Lighting a road or an estate?",
    ctaBody: "Send the location and roughly how long the stretch is. A few photos of the road help.",
    ctaLabel: "Book a site survey",
    whatsappMessage:
      "Hello Admoltech, I'd like a quote for solar street lights. Location: ___. Road/area length (approx.): ___ metres. I can send photos of the site.",
    image: "/images/services/solar-street-light.jpg",
    imageAlt: "Solar street light installed by Admoltech",
    related: ["inverter-installation-abuja", "solar-powered-boreholes-abuja", "cctv-installation-abuja"],
  },
  {
    slug: "inverter-installation-abuja",
    name: "Inverter Installation",
    shortName: "Inverters",
    category: "Backup power",
    summary: "Inverter and battery systems sized to what you actually need to keep running.",
    metaTitle: "Inverter Installation in Abuja",
    metaDescription:
      "Inverter and battery installation for homes, offices and institutions in Abuja: load assessment, system sizing, solar charging and handover.",
    headline: "Start with a list of what must stay on",
    tagline: "Hybrid inverters, battery banks and solar charging for homes, offices and institutions.",
    intro: [
      "Before we recommend anything, we list the appliances and circuits you need when the grid goes off, and for how long. A home that needs lights, fans and a fridge overnight needs a very different system from an office that needs computers and a server through a working day.",
      "That list sets the inverter size, the battery capacity and whether solar panels should charge the batteries. Then we install it with proper protection: breakers, isolators and a changeover between grid and backup.",
    ],
    benefits: ["Load list and backup hours", "Inverter and battery sizing", "Breakers, isolators, changeover", "Walk-through at handover"],
    approachTitle: "How we size and fit a system",
    approachIntro: "The right size comes from your load list, not from whichever inverter is in stock.",
    steps: [
      {
        title: "Load assessment",
        body: "We go through the building with you and write down what must keep running, and for how many hours.",
      },
      {
        title: "Installation",
        body: "Inverter, batteries and protection are mounted and wired, with solar charging added if the design calls for it.",
      },
      {
        title: "Handover",
        body: "We switch the grid off, check the backed-up circuits hold, and show you how to read the display.",
      },
    ],
    applicationsTitle: "Who uses them",
    applications:
      "Homes, offices, clinics, schools, shops and server rooms: anywhere an outage costs money or makes the building hard to use. We also fit larger multi-inverter power rooms for bigger loads.",
    ctaTitle: "Tired of the generator?",
    ctaBody: "List what you need to keep on during an outage, and for how long. We'll tell you what that takes.",
    ctaLabel: "Get a sizing",
    whatsappMessage:
      "Hello Admoltech, I'd like a quote for an inverter system. Property type: ___. Things I need to keep on during outages: ___. Hours of backup needed: ___.",
    image: "/images/inverters/hybrid-inverter-lithium.jpg",
    imageAlt: "Hybrid inverter with lithium battery installed by Admoltech",
    related: ["solar-street-light-installation-abuja", "cctv-installation-abuja", "general-contracting-abuja"],
  },
  {
    slug: "solar-powered-boreholes-abuja",
    name: "Solar-Powered Boreholes",
    shortName: "Solar boreholes",
    category: "Water",
    summary: "Daytime solar pumping into raised storage, so water still flows at night.",
    metaTitle: "Solar-Powered Boreholes in Abuja",
    metaDescription:
      "Solar-powered borehole pumping with raised tank stands for communities, schools, farms and estates in Abuja and across Nigeria.",
    headline: "Pump while the sun is up, store water up high",
    tagline: "Solar pumps, tank stands and storage for communities, schools, farms and estates.",
    intro: [
      "A solar borehole pumps while the sun is shining. The trick is storage: we lift the tanks onto a steel stand so water reaches the taps by gravity in the evening and early morning, when the pump is idle.",
      "Sizing depends on how many people or animals the water serves, how deep the water sits and how far it has to travel. We work that out on site before choosing the pump, the panels and the tank volume.",
    ],
    benefits: ["Water demand worked out", "Pump and panel sizing", "Raised tank stand", "Taps tested at handover"],
    approachTitle: "Three things to get right",
    approachIntro: "Pump, power and storage are sized together. Get one wrong and the other two can't make up for it.",
    steps: [
      {
        title: "Demand and source",
        body: "We find out who will use the water, how much they need each day, and what's known about the borehole.",
      },
      {
        title: "Pump, panels, stand",
        body: "The pump is matched to the depth and flow, the panels to the pump, and the tank stand to the storage needed overnight.",
      },
      {
        title: "Commissioning",
        body: "We run the system through a full day, check the tanks fill, and confirm water reaches every outlet.",
      },
    ],
    applicationsTitle: "Where they're used",
    applications:
      "Villages, schools, clinics, farms, estates and worksites. Anywhere water is needed daily and grid power is missing, unreliable or too expensive to run a pump on.",
    ctaTitle: "Need water on a site?",
    ctaBody: "Tell us where it is, who will use the water, and whether a borehole has already been drilled.",
    ctaLabel: "Discuss your water project",
    whatsappMessage:
      "Hello Admoltech, I'd like a quote for a solar-powered borehole. Location: ___. Number of people/users: ___. Is there an existing borehole? ___.",
    image: "/images/services/solar-powered-borehole.jpg",
    imageAlt: "Raised water tanks on a steel stand for a solar borehole",
    related: ["solar-street-light-installation-abuja", "road-construction-abuja", "general-contracting-abuja"],
  },
  {
    slug: "cctv-installation-abuja",
    name: "CCTV Installation",
    shortName: "CCTV",
    category: "Security",
    summary: "Cameras placed where they'll catch faces and plates, with recording and phone viewing.",
    metaTitle: "CCTV Installation in Abuja",
    metaDescription:
      "CCTV installation for homes, offices and businesses in Abuja: camera placement, recording, phone viewing and solar cameras for off-grid gates.",
    headline: "A camera is only useful if it's in the right place",
    tagline: "Wired and solar-powered cameras, recording and remote viewing for homes, offices and sites.",
    intro: [
      "We start by walking the property with you: gates, doors, parking, blind corners. The aim is footage that shows a face or a number plate clearly, not a wide shot of an empty yard.",
      "Then we install the cameras, run the cabling, set up recording and connect viewing to your phone. For gates and fences with no power nearby, we fit solar-powered cameras that run on their own panel.",
    ],
    benefits: ["Walk-round of the property", "Camera angles and height", "Recording set up", "Viewing on your phone"],
    approachTitle: "How we set up a system",
    approachIntro: "Camera count and type come after the walk-round, not before.",
    steps: [
      {
        title: "Walk-round",
        body: "We mark entrances, weak points, lighting and where cables can run, then agree the camera positions with you.",
      },
      {
        title: "Install",
        body: "Cameras, cabling, the recorder and any solar units go in, mounted high enough to be hard to tamper with.",
      },
      {
        title: "Set up and test",
        body: "We set recording, test footage day and night, and connect the app on your phone before we leave.",
      },
    ],
    applicationsTitle: "What we cover",
    applications:
      "Homes, offices, shops, warehouses, schools and construction sites. Gates, entrances, corridors, car parks, and remote fence lines with solar cameras.",
    ctaTitle: "Want eyes on your property?",
    ctaBody: "Tell us the type of property and which areas worry you most. We'll suggest a layout.",
    ctaLabel: "Book a walk-round",
    whatsappMessage:
      "Hello Admoltech, I'd like a quote for CCTV. Property type: ___. Areas to cover (gate, doors, parking): ___. Remote viewing on my phone? Yes/No.",
    image: "/images/services/cctv-camera-setup.jpg",
    imageAlt: "CCTV security cameras",
    related: ["inverter-installation-abuja", "solar-street-light-installation-abuja", "general-contracting-abuja"],
  },
  {
    slug: "road-construction-abuja",
    name: "Road Construction",
    shortName: "Roads",
    category: "Civil works",
    summary: "Asphalt roads with the drains and culverts that keep them from washing out.",
    metaTitle: "Road Construction in Abuja",
    metaDescription:
      "Road construction in Abuja and across Nigeria: earthworks, asphalt paving, compaction, concrete drains and culverts for estates, institutions and public roads.",
    headline: "Most roads fail because of water",
    tagline: "Earthworks, asphalt, drains and culverts for estates, institutions and public roads.",
    intro: [
      "A road surface is only as good as what's under it and what happens to the rain. That's why our road jobs include drainage from the start: side drains along the edge and culverts where water needs to cross.",
      "On the Essien Udim road in Akwa Ibom, the asphalt was laid and rolled while the drain was built alongside, and a precast culvert went in by crane. The exact layers and thicknesses on any job follow the approved design.",
    ],
    benefits: ["Base prepared and graded", "Asphalt laid and rolled", "Concrete drains and culverts", "Progress checked against the design"],
    approachTitle: "How a road job runs",
    approachIntro: "Mobilise, build in layers, then hand over a road that sheds water.",
    steps: [
      {
        title: "Mobilisation",
        body: "We confirm the design, set out the route, and bring the machines, materials and crew to site.",
      },
      {
        title: "Earthworks to asphalt",
        body: "The base is graded and compacted, drains and culverts go in, then the asphalt is laid and rolled.",
      },
      {
        title: "Handover",
        body: "We walk the finished road with you against the design and fix anything that doesn't match.",
      },
    ],
    applicationsTitle: "Roads we build",
    applications: "Estate roads, institutional and campus roads, access roads to facilities, and public roads under contract.",
    ctaTitle: "Have a road to build?",
    ctaBody: "Share the location, the length, and any drawings or bill of quantities you already have.",
    ctaLabel: "Send your road project",
    whatsappMessage:
      "Hello Admoltech, I'd like to discuss a road project. Location: ___. Approximate length: ___. I have drawings/BOQ: Yes/No.",
    image: "/images/projects/essien-udim-road-2.jpeg",
    imageAlt: "Asphalt paving on an Admoltech road project",
    related: ["general-contracting-abuja", "solar-street-light-installation-abuja", "solar-powered-boreholes-abuja"],
  },
  {
    slug: "general-contracting-abuja",
    name: "General Contracting",
    shortName: "Contracting",
    category: "Contracting",
    summary: "Several trades on one contract, with one company answerable for all of it.",
    metaTitle: "General Contractor in Abuja",
    metaDescription:
      "General contracting in Abuja and across Nigeria: procurement, site management and multi-trade delivery for private and public-sector clients. RC 8095737.",
    headline: "One contract, one company answerable",
    tagline: "Procurement, site management and multi-trade works for private and public-sector clients.",
    intro: [
      "Many projects need more than one trade: a road with street lights, a building with solar backup and cameras, a water scheme with its own power. Hiring each trade separately means managing the gaps between them yourself.",
      "As general contractor we buy the materials, schedule the crews, keep the site moving and report progress to you. Our electrical, solar, water, security and civil teams cover most of the work directly.",
    ],
    benefits: ["Programme and scope", "Materials bought and delivered", "Crews scheduled on site", "Regular progress reports"],
    approachTitle: "What we take off your hands",
    approachIntro: "You deal with one contact. We deal with the suppliers, the crews and the sequence.",
    steps: [
      {
        title: "Scope and programme",
        body: "We break the project into packages, agree the sequence and set a programme you can check progress against.",
      },
      {
        title: "Procurement and site",
        body: "Materials are bought and delivered, sometimes to awkward places. Crews arrive in the right order.",
      },
      {
        title: "Close-out",
        body: "Snags are listed and fixed, and the finished works are handed over with the paperwork you need.",
      },
    ],
    applicationsTitle: "Typical contracts",
    applications:
      "Estate infrastructure, institutional projects, government works and commercial fit-outs, especially where power, water, lighting and civil works overlap.",
    ctaTitle: "Planning a multi-trade project?",
    ctaBody: "Send the brief, any drawings, the location and when you need it finished.",
    ctaLabel: "Send your brief",
    whatsappMessage:
      "Hello Admoltech, I'd like to discuss a project. Location: ___. Scope (what needs doing): ___. Target completion date: ___.",
    image: "/images/services/general-contracting.jpg",
    imageAlt: "Building under construction with scaffolding",
    related: ["road-construction-abuja", "solar-street-light-installation-abuja", "cctv-installation-abuja"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
