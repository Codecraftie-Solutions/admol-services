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
  image: string;
  imageAlt: string;
  related: string[];
};

export const services: Service[] = [
  {
    slug: "solar-street-light-installation-abuja",
    name: "Solar Street Lights",
    shortName: "Street Lights",
    category: "Energy Infrastructure",
    summary:
      "Design, supply and installation of dependable solar street lighting for roads, estates and public spaces.",
    metaTitle: "Solar Street Light Installation in Abuja",
    metaDescription:
      "Solar street-light design, supply and installation for roads, estates, campuses and public spaces in Abuja and across Nigeria.",
    headline: "Lighting planned for the site, not selected from a catalogue",
    tagline: "Off-grid lighting solutions for roads, estates, campuses and public spaces.",
    intro: [
      "Admoltech Services Ltd. designs, supplies and installs solar street-light systems for private and public environments in Abuja and across Nigeria. We begin with the road, site layout, required coverage and operating conditions before recommending a configuration.",
      "A properly planned system considers solar exposure, pole positions, lighting objectives, battery autonomy, controls and the practical realities of installation and maintenance.",
    ],
    benefits: [
      "Site and lighting assessment",
      "System and component sizing",
      "Professional installation",
      "Testing and handover",
    ],
    approachTitle: "How we deliver solar street-light projects",
    approachIntro:
      "Every engagement is shaped by the intended use of the area and the client’s project requirements.",
    steps: [
      {
        title: "Survey and planning",
        body: "We review the route or site, lighting priorities, potential obstructions, solar access and installation conditions.",
      },
      {
        title: "Supply and installation",
        body: "Suitable poles, luminaires, panels, batteries and controls are coordinated and installed to the agreed scope.",
      },
      {
        title: "Testing and support",
        body: "The completed system is checked, commissioned and handed over with practical operating and maintenance guidance.",
      },
    ],
    applicationsTitle: "Where solar street lighting can be used",
    applications:
      "Our solutions can be planned for access roads, residential estates, institutional campuses, commercial premises, car parks and other public spaces where dependable night-time visibility is required.",
    ctaTitle: "Planning a solar street-light project?",
    ctaBody:
      "Tell us about the location, road or property. We will discuss the intended coverage and arrange the next practical step.",
    ctaLabel: "Request a site assessment",
    image: "/images/services/solar-street-light.jpg",
    imageAlt: "Solar street light installed by Admoltech",
    related: [
      "inverter-installation-abuja",
      "solar-powered-boreholes-abuja",
      "cctv-installation-abuja",
    ],
  },
  {
    slug: "inverter-installation-abuja",
    name: "Inverter Installation",
    shortName: "Inverters",
    category: "Backup Power",
    summary:
      "Properly sized inverter and battery systems for homes, businesses and institutions.",
    metaTitle: "Inverter Installation in Abuja",
    metaDescription:
      "Professional inverter and battery installation for homes, offices and institutions in Abuja, with load assessment, sizing and support.",
    headline: "An inverter system should start with a load assessment",
    tagline: "Backup power systems sized around the equipment that matters to you.",
    intro: [
      "Admoltech plans and installs inverter and battery systems for homes, offices, commercial premises and institutions in Abuja. Before equipment is selected, we identify the appliances and circuits that need backup, expected operating time and the available charging options.",
      "This practical assessment helps align inverter capacity, battery storage, protection and wiring with the actual requirement instead of relying on guesswork.",
    ],
    benefits: [
      "Essential-load assessment",
      "Inverter and battery sizing",
      "Protection and installation",
      "Commissioning and guidance",
    ],
    approachTitle: "From power audit to handover",
    approachIntro:
      "The recommended solution depends on the load, backup duration, site wiring and whether solar charging is required.",
    steps: [
      {
        title: "Load assessment",
        body: "We identify essential equipment, usage patterns, existing electrical conditions and the client’s backup priorities.",
      },
      {
        title: "System installation",
        body: "The inverter, batteries, changeover arrangement and protective components are installed to the agreed design.",
      },
      {
        title: "Commissioning",
        body: "We test operation, confirm supported loads and explain practical system use and routine care.",
      },
    ],
    applicationsTitle: "Backup power for different environments",
    applications:
      "Inverter systems can support essential lighting, electronics, office equipment, communications and other selected loads. Final capacity is determined only after the requirement and site have been assessed.",
    ctaTitle: "Need dependable backup power?",
    ctaBody:
      "Share the equipment you want to support and your preferred backup duration. We will help define the right next step.",
    ctaLabel: "Request an assessment",
    image: "/images/inverters/hybrid-inverter-lithium.jpg",
    imageAlt: "Hybrid inverter with lithium battery installed by Admoltech",
    related: [
      "solar-street-light-installation-abuja",
      "cctv-installation-abuja",
      "general-contracting-abuja",
    ],
  },
  {
    slug: "solar-powered-boreholes-abuja",
    name: "Solar-Powered Boreholes",
    shortName: "Solar Boreholes",
    category: "Water Infrastructure",
    summary:
      "Solar pumping solutions that provide reliable water access without dependence on grid electricity.",
    metaTitle: "Solar-Powered Boreholes in Abuja",
    metaDescription:
      "Solar-powered borehole and water-pumping solutions planned for communities, institutions, farms and properties in Abuja and Nigeria.",
    headline: "Solar pumping planned around demand and site conditions",
    tagline: "Water-pumping solutions designed to operate with solar energy.",
    intro: [
      "Admoltech delivers solar-powered borehole and pumping solutions for communities, institutions, farms, commercial properties and other facilities in Abuja and across Nigeria.",
      "The system must bring together the water source, pump requirement, solar array, controls, storage and distribution arrangement. We assess these connected requirements before defining the project scope.",
    ],
    benefits: [
      "Site and water-demand review",
      "Pump and solar-system planning",
      "Storage and distribution coordination",
      "Installation and commissioning",
    ],
    approachTitle: "Coordinated water and solar delivery",
    approachIntro:
      "The final design depends on site findings, expected usage and the agreed water-delivery scope.",
    steps: [
      {
        title: "Requirement assessment",
        body: "We review the intended users, expected demand, site access and the available information about the water source.",
      },
      {
        title: "System coordination",
        body: "Pumping, solar power, controls, storage and supporting works are aligned into a practical project plan.",
      },
      {
        title: "Installation and testing",
        body: "The agreed components are installed, checked and commissioned before handover.",
      },
    ],
    applicationsTitle: "Water access without dependence on daily grid supply",
    applications:
      "Solar pumping can support locations where reliable daytime water production is needed and grid electricity is unavailable, unreliable or operationally inconvenient.",
    ctaTitle: "Planning a solar-powered water project?",
    ctaBody:
      "Tell us who the system will serve, the project location and any existing borehole or site information.",
    ctaLabel: "Request a site discussion",
    image: "/images/services/solar-powered-borehole.jpg",
    imageAlt: "Elevated water tank on a solar-powered borehole",
    related: [
      "solar-street-light-installation-abuja",
      "road-construction-abuja",
      "general-contracting-abuja",
    ],
  },
  {
    slug: "cctv-installation-abuja",
    name: "CCTV Installation",
    shortName: "CCTV",
    category: "Security Systems",
    summary:
      "Security camera planning, installation and configuration for homes, offices and commercial properties.",
    metaTitle: "CCTV Installation in Abuja",
    metaDescription:
      "CCTV camera planning, installation, recording and remote-viewing setup for homes, offices and commercial properties in Abuja.",
    headline: "Useful camera coverage begins with a site survey",
    tagline: "Security-camera systems designed around visibility, recording and access needs.",
    intro: [
      "Admoltech plans, installs and configures CCTV systems for homes, offices, institutions and commercial properties in Abuja. We first identify the areas that need observation, important entry points, lighting conditions and how footage should be stored or accessed.",
      "The installation can then be planned around camera placement, cabling, recording, network access and power availability.",
    ],
    benefits: [
      "Coverage and risk assessment",
      "Camera-position planning",
      "Recording configuration",
      "Remote-viewing setup",
    ],
    approachTitle: "From coverage planning to user handover",
    approachIntro:
      "The equipment and layout are selected after the property and monitoring objectives are understood.",
    steps: [
      {
        title: "Site survey",
        body: "We review entrances, vulnerable areas, viewing angles, lighting, cable routes and recording requirements.",
      },
      {
        title: "Installation",
        body: "Cameras, recording equipment, cabling and supporting components are installed to the approved scope.",
      },
      {
        title: "Configuration",
        body: "Recording, viewing and available remote-access features are tested before the system is handed over.",
      },
    ],
    applicationsTitle: "Security visibility for occupied and unattended spaces",
    applications:
      "CCTV can help property owners and facility managers review activity around gates, entrances, corridors, parking areas, workspaces and other important locations.",
    ctaTitle: "Need a CCTV system for your property?",
    ctaBody:
      "Tell us the property type, important areas and whether local or remote viewing is required.",
    ctaLabel: "Request a security survey",
    image: "/images/services/cctv-camera-setup.jpg",
    imageAlt: "CCTV security cameras for property monitoring",
    related: [
      "inverter-installation-abuja",
      "solar-street-light-installation-abuja",
      "general-contracting-abuja",
    ],
  },
  {
    slug: "road-construction-abuja",
    name: "Road Construction",
    shortName: "Roads",
    category: "Civil Infrastructure",
    summary:
      "Road construction and supporting civil works delivered with attention to safety, durability and site requirements.",
    metaTitle: "Road Construction in Abuja",
    metaDescription:
      "Road construction and supporting civil works for private and public-sector projects in Abuja and across Nigeria.",
    headline: "Road delivery begins with the ground and the intended use",
    tagline: "Road and supporting civil works planned around real site requirements.",
    intro: [
      "Admoltech undertakes road construction and supporting civil works for private and public-sector requirements in Abuja and across Nigeria. Project planning considers the site condition, traffic expectations, access, drainage and the specified finish.",
      "The exact work sequence and materials depend on the approved design, site investigation and contract scope.",
    ],
    benefits: [
      "Site and scope review",
      "Earthworks coordination",
      "Drainage and supporting works",
      "Quality and progress control",
    ],
    approachTitle: "Structured delivery from mobilisation to handover",
    approachIntro:
      "We coordinate the work around the approved requirements and the conditions encountered on site.",
    steps: [
      {
        title: "Review and mobilisation",
        body: "We establish scope, access, programme, site controls and the resources required for the agreed works.",
      },
      {
        title: "Civil works",
        body: "Earthworks, drainage, pavement layers and surfacing activities are coordinated according to the project specification.",
      },
      {
        title: "Inspection and handover",
        body: "Progress and completed work are reviewed against the agreed scope before final handover.",
      },
    ],
    applicationsTitle: "Infrastructure for private and public environments",
    applications:
      "Road and civil scopes may serve estates, institutional premises, commercial facilities, access routes and wider public infrastructure projects.",
    ctaTitle: "Have a road or civil-works requirement?",
    ctaBody:
      "Share the location, available drawings or scope and the intended project outcome so we can review the next step.",
    ctaLabel: "Request a project discussion",
    image: "/images/projects/essien-udim-road-2.jpeg",
    imageAlt: "Asphalt paving on an Admoltech road project",
    related: [
      "general-contracting-abuja",
      "solar-street-light-installation-abuja",
      "solar-powered-boreholes-abuja",
    ],
  },
  {
    slug: "general-contracting-abuja",
    name: "General Contracting",
    shortName: "Contracting",
    category: "Project Delivery",
    summary:
      "Coordinated project delivery, procurement and general contracting for private and public-sector clients.",
    metaTitle: "General Contractor in Abuja",
    metaDescription:
      "General contracting, procurement and coordinated project delivery for private and public-sector clients in Abuja and across Nigeria.",
    headline: "One coordinated approach across the project scope",
    tagline: "Coordinated project delivery for private and public-sector requirements.",
    intro: [
      "Admoltech Services Ltd. provides general contracting and project-delivery support for private and public-sector clients in Abuja and across Nigeria. We coordinate planning, procurement, site activities and communication around the approved scope.",
      "Clear responsibilities, appropriate resources and practical progress control help keep the different parts of a project aligned from mobilisation through handover.",
    ],
    benefits: [
      "Scope and programme coordination",
      "Procurement support",
      "Site activity management",
      "Quality and handover control",
    ],
    approachTitle: "Practical coordination throughout delivery",
    approachIntro:
      "Our role is defined by the contract and the project’s technical, commercial and reporting requirements.",
    steps: [
      {
        title: "Scope planning",
        body: "We review requirements, responsibilities, programme, resources, interfaces and delivery constraints.",
      },
      {
        title: "Procurement and execution",
        body: "Materials, specialist inputs and site activities are coordinated against the agreed scope and programme.",
      },
      {
        title: "Control and handover",
        body: "Progress, quality items and completion requirements are tracked through final project handover.",
      },
    ],
    applicationsTitle: "Technical services within a wider project",
    applications:
      "Our energy, security, water and infrastructure capabilities can support standalone requirements or form part of a coordinated general-contracting scope.",
    ctaTitle: "Need a dependable Abuja-based contractor?",
    ctaBody:
      "Send the project brief, available drawings, location and expected programme so we can review the requirement.",
    ctaLabel: "Request a project discussion",
    image: "/images/services/general-contracting.jpg",
    imageAlt: "Building under construction with scaffolding",
    related: [
      "road-construction-abuja",
      "solar-street-light-installation-abuja",
      "cctv-installation-abuja",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
