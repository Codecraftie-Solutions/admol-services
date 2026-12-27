import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { ServiceCard } from "@/components/cards/service-card";
import { Process } from "@/components/home/process";
import { CtaPanel } from "@/components/site/cta-panel";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Solar street lights, inverter installation, solar-powered boreholes, CCTV, road construction and general contracting — delivered by Admoltech from Abuja across Nigeria.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Six service lines. One accountable contractor."
        description="Energy, water, security and civil infrastructure — delivered as standalone installations or combined into one coordinated contract."
        crumbs={[{ label: "Services", href: "/services" }]}
      />

      <section className="container-page pb-20 lg:pb-28">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug}>
              <ServiceCard
                service={s}
                index={i}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      </section>

      <div className="border-t border-line">
        <Process />
      </div>

      <CtaPanel
        title="Not sure which service you need?"
        body="Describe the site and the problem you’re solving. We’ll recommend the right combination after an assessment."
      />
    </>
  );
}
