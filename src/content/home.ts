/**
 * Home-page content.
 *
 * Items marked `placeholder: true` are layout stand-ins. Replace them with real
 * quotes from Admoltech clients before launch — placeholders render with a
 * visible "Sample" badge so they can't ship unnoticed.
 */

export const process = [
  {
    title: "We visit the site",
    body: "Someone from our team goes out, measures, takes photos and talks to whoever will use the system. We don't size anything from a phone call.",
  },
  {
    title: "You get a written scope",
    body: "Equipment, quantities, timeline and cost, written down and agreed before anything is bought.",
  },
  {
    title: "Our crew installs",
    body: "Foundations, poles, panels, cabling and equipment go in under an Admoltech supervisor. We photograph each stage with a GPS-stamped camera.",
  },
  {
    title: "Handover, then support",
    body: "We test the system with you, show you how to run it, and stay on the phone and WhatsApp afterwards.",
  },
];

/** Logistics photo story: the hard-to-reach side of the work. */
export const logistics = [
  {
    src: "/images/field/fanshanu-canoe-transport.jpg",
    alt: "Boxed light units and steel rebar loaded in a canoe",
    place: "Fanshanu, Kaduna",
    caption: "Light units and rebar crossed the river by canoe.",
  },
  {
    src: "/images/field/esa-oke-pole-foundation.jpg",
    alt: "Concrete base for a street-light pole",
    place: "Esa Oke, Osun",
    caption: "Pole set in a fresh concrete base.",
    geo: { lat: 7.753458, lng: 4.891902, date: "2024-05-03" },
  },
  {
    src: "/images/field/ipetumodu-foundation-dig.jpg",
    alt: "Crew digging a pole foundation by hand",
    place: "Ipetumodu, Osun",
    caption: "Foundation dug by hand.",
    geo: { lat: 7.479654, lng: 4.40326, date: "2024-07-29" },
  },
  {
    src: "/images/field/galma-poles.jpg",
    alt: "Galvanised poles stacked on site",
    place: "Galma, Kaduna",
    caption: "Galvanised poles delivered and stacked.",
  },
  {
    src: "/images/field/makurdi-pole-delivery.jpg",
    alt: "Crew handling a pole and light head",
    place: "Makurdi, Benue",
    caption: "Pole and solar panel arriving on site.",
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
    quote: "Client quote goes here. Ask for one specific detail: what changed after the job, such as water at the taps every evening, or the road lit all night.",
    name: "Client name",
    role: "Role, organisation, location",
    placeholder: true,
  },
  {
    quote: "Second client quote. Short and in the client's own words works best.",
    name: "Client name",
    role: "Role, organisation, location",
    placeholder: true,
  },
];
