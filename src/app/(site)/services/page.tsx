import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ServiceCard } from "@/components/cards/service-card";
import { Process } from "@/components/home/process";
import { CtaPanel } from "@/components/site/cta-panel";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { services } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  title: "Solar, CCTV, Borehole & Road Services in Abuja",
  description: "Solar street lights, inverters, solar boreholes, CCTV, road construction and general contracting from an Abuja contractor working across Nigeria.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What we install and build."
        description="Solar lighting, backup power, boreholes, CCTV, roads and general contracting. Hire us for one of them, or for a whole site."
        crumbs={[{ label: "Services", href: "/services" }]}
      />

      <section className="container-page pb-20 lg:pb-28">
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <RevealItem key={s.slug}>
              <ServiceCard
                service={s}
                index={i}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="container-page pb-20 lg:pb-28">
        <Link
          href="/maintenance-plans"
          className="group flex flex-col gap-4 rounded-[1.75rem] bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <span>
            <span className="block font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">After installation</span>
            <span className="mt-1 block text-2xl font-semibold tracking-tight">Maintenance plans</span>
            <span className="mt-1 block text-sm text-white/65">Scheduled visits for inverters, boreholes, street lights and CCTV.</span>
          </span>
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-brand-500 px-5 py-3 text-sm font-medium sm:self-center">
            See the plans <ArrowUpRight aria-hidden className="size-4" />
          </span>
        </Link>
      </section>

      <div className="border-t border-line">
        <Process />
      </div>

      <CtaPanel
        title="Describe the problem instead."
        body="No water in the evenings, dark roads, power cuts at 6pm. Tell us what's wrong and we'll work out which of these services fixes it."
        image="/images/field/community-street-lights-night.jpg"
      />
    </>
  );
}
