import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { BadgeCheck, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "./contact-form";
import { site } from "@/content/site";
import { getSettings } from "@/sanity/settings";
import { billboard } from "@/content/media";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Contact Admoltech Services Ltd. | Abuja, Nigeria",
  description: "Contact Admoltech in Utako, Abuja about solar street lights, inverters, solar boreholes, CCTV or road works. Call or WhatsApp +234 906 070 4168.",
  path: "/contact",
  absoluteTitle: true,
});

export default async function ContactPage() {
  const contact = await getSettings();
  const details = [
    {
      icon: Phone,
      label: "Call us",
      content: contact.phones.map((p) => (
        <a key={p.href} href={p.href} className="block hover:text-brand-600">
          {p.display}
        </a>
      )),
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      content: (
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600">
          Same number, send photos
        </a>
      ),
    },
    {
      icon: Mail,
      label: "Email",
      content: (
        <a href={`mailto:${contact.email}`} className="hover:text-brand-600">
          {contact.email}
        </a>
      ),
    },
    { icon: MapPin, label: "Office", content: contact.address },
    { icon: BadgeCheck, label: "Registration", content: site.rcNumber },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us where the site is."
        description="Fill in the form, or send a few photos and a location pin on WhatsApp. We reply during business hours."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <section className="container-page pb-20 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="rounded-[1.75rem] bg-surface p-6 sm:p-10 lg:col-span-7">
            <h2 className="text-xl font-semibold">Enquiry form</h2>
            <p className="mt-1 mb-8 text-sm text-muted">
              The more you tell us about the site, the more useful our first reply will be.
            </p>
            <ContactForm />
          </Reveal>

          <aside className="lg:col-span-5">
            <RevealGroup className="divide-y divide-line border-y border-line">
              {details.map(({ icon: Icon, label, content }) => (
                <RevealItem key={label} className="flex gap-4 py-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <div className="text-sm">
                    <p className="text-muted">{label}</p>
                    <div className="mt-1 font-medium">{content}</div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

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
                Our billboard on the Kubwa corridor, FCT.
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
