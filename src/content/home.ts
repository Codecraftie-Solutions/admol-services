/**
 * Home-page content.
 *
 * Items marked `placeholder: true` are layout stand-ins. Replace them with real
 * figures/quotes from Admoltech before launch — placeholders render with a
 * visible "Sample" badge so they can't ship unnoticed.
 */

export const process = [
  {
    title: "Site inspection & requirements",
    body: "We begin with the site, the operational requirement and the conditions the completed system must handle — site inspection, requirement review and a technical scope matched to the intended use.",
  },
  {
    title: "Technical design & procurement",
    body: "Suitable materials, equipment and delivery methods are selected around the approved scope, with site-specific safety planning and procurement coordination.",
  },
  {
    title: "Professional installation",
    body: "Field work is carried out under proper site supervision, with quality review at each stage before the system is commissioned.",
  },
  {
    title: "Handover & after-sales support",
    body: "Clear handover, practical operating and maintenance guidance, and accessible technical support after delivery.",
  },
];

export const values = [
  {
    eyebrow: "Accountability",
    title: "Accountable delivery",
    body: "Registered company processes, clear project scope and practical coordination from assessment to handover.",
    image: "/images/projects/essien-udim-road-3.jpeg",
  },
  {
    eyebrow: "Capability",
    title: "Technical capability",
    body: "Installation experience across solar, electrical, water, security and supporting civil works.",
    image: "/images/projects/ife-transformer.jpeg",
  },
  {
    eyebrow: "Support",
    title: "Responsive support",
    body: "Accessible guidance before installation and continued technical support after project delivery.",
    image: "/images/services/solar-street-light-install.jpg",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  placeholder?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Client testimonial goes here — a short, specific quote about the project, the result and what working with Admoltech was like.",
    name: "Client name",
    role: "Role, Organisation",
    placeholder: true,
  },
  {
    quote:
      "Second client testimonial goes here. Real quotes that mention a measurable outcome (hours of backup, water supply, lighting coverage) work best.",
    name: "Client name",
    role: "Role, Organisation",
    placeholder: true,
  },
];
