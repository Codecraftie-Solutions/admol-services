export const site = {
  name: "Admoltech Services Ltd.",
  shortName: "Admoltech",
  url: "https://www.admolservices.com",
  description:
    "Admoltech delivers solar street lights, inverter installations, solar boreholes, CCTV, road construction and general contracting in Abuja and across Nigeria.",
  rcNumber: "RC 8095737",
  email: "info@admolservices.com",
  phones: [
    { display: "+234 906 070 4168", href: "tel:+2349060704168" },
    { display: "+234 807 760 7620", href: "tel:+2348077607620" },
  ],
  whatsapp: "https://wa.me/2349060704168",
  address: "Suite B9, Abraham Plaza, Beside ABC Transport, Utako, Abuja",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/admolservices" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/admolservices" },
  ],
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
