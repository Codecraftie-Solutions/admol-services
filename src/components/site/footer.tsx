import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { ButtonLink } from "@/components/ui/button";

const company = [
  { label: "About Admoltech", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      {/* CTA band */}
      <div className="container-page border-b border-white/10 py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Ready to start your next energy, water or infrastructure project?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60">
              Share your location and requirement. We will review it and arrange the next
              practical step, from site assessment to a written proposal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <ButtonLink href="/contact" arrow>
              Request a quote
            </ButtonLink>
            <ButtonLink href={site.whatsapp} variant="outline-light" external>
              <MessageCircle aria-hidden className="size-4" />
              Chat on WhatsApp
            </ButtonLink>
          </div>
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
            Solar, security, water and infrastructure solutions delivered across Nigeria.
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
          <li>{site.address}</li>
          {site.phones.map((p) => (
            <li key={p.href}>
              <a href={p.href} className="hover:text-white">
                {p.display}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className="hover:text-white">
              {site.email}
            </a>
          </li>
          <li className="flex gap-4 pt-2">
            {site.social.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </li>
        </FooterCol>
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/40 sm:flex-row sm:justify-between">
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
