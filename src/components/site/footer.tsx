import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { getSettings } from "@/sanity/settings";
import { RollingNumber } from "@/components/motion/rolling-number";
import { SocialIcon } from "@/components/ui/social-icons";
import { services } from "@/content/services";

const company = [
  { label: "About Admoltech", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Inverter calculator", href: "/inverter-calculator" },
  { label: "Maintenance plans", href: "/maintenance-plans" },
  { label: "Contact", href: "/contact" },
];

export async function Footer() {
  const contact = await getSettings();
  return (
    <footer className="bg-ink text-white">
      {/* Contact strip: the number is the call to action. */}
      <div className="container-page border-b border-white/10 py-16 lg:py-20">
        <p className="font-mono text-[11px] tracking-[0.14em] text-white/50 uppercase">
          Talk to the office in Utako
        </p>
        <a
          href={contact.phones[0].href}
          className="group mt-4 inline-flex max-w-full items-baseline gap-2 text-[1.85rem] leading-tight font-semibold tracking-tight min-[400px]:text-4xl sm:gap-4 sm:text-6xl lg:text-7xl"
        >
          <RollingNumber text={contact.phones[0].display} />
          <ArrowUpRight
            aria-hidden
            className="size-6 shrink-0 text-sun-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 min-[400px]:size-8 sm:size-12"
          />
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/60">
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
            <MessageCircle aria-hidden className="size-4" />
            WhatsApp the same number
          </a>
          <a href={`mailto:${contact.email}`} className="hover:text-white">
            {contact.email}
          </a>
          <Link href="/contact" className="hover:text-white">
            Or use the enquiry form
          </Link>
        </div>
      </div>

      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image
            src="/brand/admoltech-logo.png"
            alt={site.name}
            width={1829}
            height={527}
            className="h-9 w-auto"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Solar lighting, backup power, boreholes, CCTV and roads. Registered in Nigeria, working in seven states.
          </p>
          <p className="mt-3 text-xs text-white/40">{site.rcNumber}</p>
        </div>

        <FooterCol title="Services" className="lg:col-span-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="hover:text-white">
                {s.name}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Company" className="lg:col-span-2">
          {company.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Contact" className="lg:col-span-3">
          <li>{contact.address}</li>
          {contact.phones.map((p) => (
            <li key={p.href}>
              <a href={p.href} className="hover:text-white">
                {p.display}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${contact.email}`} className="hover:text-white">
              {contact.email}
            </a>
          </li>
          <li className="flex gap-2 pt-3">
            {[...contact.social, { label: "WhatsApp", href: contact.whatsapp }].map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Admoltech on ${s.label}`}
                title={s.label}
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-400 hover:text-white"
              >
                <SocialIcon name={s.label} className="size-4" />
              </a>
            ))}
          </li>
        </FooterCol>
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-white/10 pt-6 pb-20 text-xs text-white/40 sm:flex-row sm:justify-between sm:pb-6">
        <p>
          © <CopyrightYear /> {site.name} All rights reserved.
        </p>
        <p>Abuja, Nigeria</p>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function FooterCol({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="text-sm font-medium">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm text-white/60">{children}</ul>
    </div>
  );
}
