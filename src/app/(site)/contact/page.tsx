import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "./contact-form";
import { site } from "@/content/site";
import { billboard } from "@/content/media";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Admoltech Services Ltd. in Utako, Abuja for solar street lights, inverters, solar boreholes, CCTV, roads and general contracting. Call +234 906 070 4168.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const details = [
    {
      icon: Phone,
      label: "Call us",
      content: site.phones.map((p) => (
        <a key={p.href} href={p.href} className="block hover:text-brand-600">
          {p.display}
        </a>
      )),
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      content: (
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600">
          Chat with our team
        </a>
      ),
    },
    {
      icon: Mail,
      label: "Email",
      content: (
        <a href={`mailto:${site.email}`} className="hover:text-brand-600">
          {site.email}
        </a>
      ),
    },
    { icon: MapPin, label: "Office", content: site.address },
    { icon: BadgeCheck, label: "Registration", content: site.rcNumber },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us about your project."
        description="Share the location and what you need. Our team will respond using the contact details you provide."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <section className="container-page pb-20 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="rounded-[1.75rem] bg-surface p-6 sm:p-10 lg:col-span-7">
            <h2 className="text-xl font-semibold">Send an enquiry</h2>
            <p className="mt-1 mb-8 text-sm text-muted">Fields marked as optional can be left blank.</p>
            <ContactForm />
          </div>

          <aside className="lg:col-span-5">
            <ul className="divide-y divide-line border-y border-line">
              {details.map(({ icon: Icon, label, content }) => (
                <li key={label} className="flex gap-4 py-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <div className="text-sm">
                    <p className="text-muted">{label}</p>
                    <div className="mt-1 font-medium">{content}</div>
                  </div>
                </li>
              ))}
            </ul>

            <figure className="mt-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
                <Image
                  src={billboard.src}
                  alt={billboard.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted">
                Find us on the road too — our billboard along the Kubwa corridor, FCT.
              </figcaption>
            </figure>
          </aside>
        </div>
      </section>

      <section className="container-page pb-20 lg:pb-28">
        <div className="overflow-hidden rounded-[1.75rem] ring-1 ring-line">
          <iframe
            title="Map showing Admoltech's office at Abraham Plaza, Utako, Abuja"
            src="https://maps.google.com/maps?hl=en&q=Abraham%20Plaza%2C%20Utako%2C%20Abuja&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[420px] w-full border-0"
          />
        </div>
      </section>
    </>
  );
}
