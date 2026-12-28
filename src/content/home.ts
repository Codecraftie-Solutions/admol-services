/**
 * Home-page content.
 *
 * Testimonials marked `draft: true` are stand-ins until real client quotes arrive.
 * They show a "Draft" badge and never render on the production deploy.
 */

export const processSteps = [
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
  service: string;
  /**
   * Drafts are written to fill the layout until real client quotes arrive.
   * They render locally and on Vercel preview deploys, but are filtered out of the
   * production site (see `visibleTestimonials`), so invented quotes can't go live.
   */
  draft?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Before the lights went up, residents wouldn't use the back road after seven. Admoltech walked the whole stretch with us, showed us where every pole would stand, and kept to the schedule they gave us. Every light still comes on at dusk.",
    name: "Client name to confirm",
    role: "Estate manager, Abuja",
    service: "Solar street lights",
    draft: true,
  },
  {
    quote:
      "They began with a list of what we couldn't afford to lose power on: the vaccine fridge, the lab computer, the ward lights. The system they sized has carried us through every outage since, and the generator mostly sits idle now.",
    name: "Client name to confirm",
    role: "Practice manager, private clinic",
    service: "Inverter installation",
    draft: true,
  },
  {
    quote:
      "We used to buy water by the jerrycan. Now the tank fills while the sun is up and the taps still run in the evening. The crew also showed two of our young men how to check the panels and the pump.",
    name: "Client name to confirm",
    role: "Community development chair, FCT",
    service: "Solar-powered borehole",
    draft: true,
  },
];

/** Hides draft quotes on the live site; shows them locally and on preview deploys. */
export function visibleTestimonials() {
  const isLive = process.env.VERCEL_ENV === "production";
  return isLive ? testimonials.filter((t) => !t.draft) : testimonials;
}
