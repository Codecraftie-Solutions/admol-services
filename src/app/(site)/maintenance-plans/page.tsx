import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, Check, MessageCircle, Wrench } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaPanel } from "@/components/site/cta-panel";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { getPlans } from "@/sanity/plans";
import { getSettings } from "@/sanity/settings";
import { getService } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  title: "Maintenance Plans for Inverters, Boreholes, Street Lights & CCTV",
  description:
    "Scheduled maintenance from Admoltech for inverter systems, solar boreholes, solar street lights and CCTV in Abuja and across Nigeria. Fewer breakdowns, longer equipment life.",
  path: "/maintenance-plans",
});

const serviced = ["inverter-installation-abuja", "solar-powered-boreholes-abuja", "solar-street-light-installation-abuja", "cctv-installation-abuja"];

export default async function MaintenancePlansPage() {
  const [plans, contact] = await Promise.all([getPlans(), getSettings()]);

  return (
    <>
      <PageHeader
        eyebrow="Maintenance"
        title="Keep it working after we leave."
        description="Batteries age, panels collect dust, pumps wear and cameras drift. Scheduled visits catch problems before they become outages."
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Maintenance plans", href: "/maintenance-plans" },
        ]}
      />

      <section className="container-page pb-20 lg:pb-28">
        {plans.length > 0 ? (
          <RevealGroup as="div" className="grid gap-6 md:grid-cols-2">
            {plans.map((plan) => {
              const service = getService(plan.service);
              return (
                <RevealItem as="article" key={plan._id} className="flex flex-col rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-line sm:p-8">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-brand-600 uppercase">{service?.name ?? "Maintenance"}</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight">{plan.name}</h2>
                  <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted">
                    <CalendarClock aria-hidden className="size-4 text-sky-600" />
                    {plan.frequency}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-line pt-6">
                    {plan.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-sm">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {plan.idealFor && <p className="mt-6 text-sm text-muted">Ideal for: {plan.idealFor}</p>}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                    <p className="font-semibold">{plan.price || "Price on request"}</p>
                    <a
                      href={whatsappLink(contact.whatsapp, `Hello Admoltech, I'm interested in the "${plan.name}" maintenance plan. Location: ___. Equipment I have: ___.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-500 px-4 text-sm font-medium text-white transition-colors hover:bg-brand-600"
                    >
                      <MessageCircle aria-hidden className="size-4" />
                      Ask about this plan
                    </a>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        ) : (
          <div className="grid gap-10 rounded-[1.75rem] bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="grid size-12 place-items-center rounded-full bg-white text-brand-600">
                <Wrench aria-hidden className="size-5" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">We service what we install.</h2>
              <p className="mt-3 max-w-xl text-muted">
                Tell us what you have and where it is. We&apos;ll suggest a maintenance schedule and send a price for regular
                visits.
              </p>
              <a
                href={whatsappLink(contact.whatsapp, "Hello Admoltech, I'd like a maintenance plan. Equipment: ___. Location: ___.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-5 text-sm font-medium text-white transition-colors hover:bg-brand-600"
              >
                <MessageCircle aria-hidden className="size-4" />
                Ask about maintenance on WhatsApp
              </a>
            </div>
            <ul className="space-y-2 lg:col-span-5">
              {serviced.map((slug) => {
                const s = getService(slug)!;
                return (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm ring-1 ring-line hover:ring-ink/30">
                      {s.name}
                      <span className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">{s.category}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why it pays"
            title="Cheaper than the breakdown"
            aside="Many failures start as something small that a routine visit would catch."
          />
          <RevealGroup as="div" className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { t: "Batteries last longer", b: "Checking charge settings and connections avoids the slow damage that shortens battery life." },
              { t: "Panels produce more", b: "Dust and bird droppings cut solar output. Cleaning restores it, especially in harmattan." },
              { t: "Problems found early", b: "A loose terminal or worn pump bearing is a quick fix on a visit, and an outage if it's left." },
            ].map((x) => (
              <RevealItem as="div" key={x.t} className="rounded-[var(--radius-card)] bg-surface p-6">
                <h3 className="text-lg font-semibold">{x.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{x.b}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaPanel
        title="Equipment installed by someone else?"
        body="Send photos of your inverter, panels, pump or cameras and where they are. We'll tell you whether we can take it on and what a visit would cover."
        whatsappText="Hello Admoltech, I'd like to ask about maintenance for equipment installed by another company. Equipment: ___. Location: ___."
      />
    </>
  );
}
