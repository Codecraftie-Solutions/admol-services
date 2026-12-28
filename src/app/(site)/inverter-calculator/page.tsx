import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { InverterCalculator } from "@/components/tools/inverter-calculator";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata } from "@/lib/seo";
import { getSettings } from "@/sanity/settings";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaPanel } from "@/components/site/cta-panel";

export const metadata: Metadata = pageMetadata({
  title: "Inverter Size Calculator for Nigerian Homes & Offices",
  description:
    "Work out what size inverter, lithium battery and solar panels you need. Pick your appliances and backup hours, then send the estimate to Admoltech for a quote.",
  path: "/inverter-calculator",
});

export default async function InverterCalculatorPage() {
  const contact = await getSettings();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Inverter size calculator",
          url: `${site.url}/inverter-calculator`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
          provider: { "@type": "GeneralContractor", "@id": `${site.url}/#business`, name: site.name },
        }}
      />
      <PageHeader
        eyebrow="Free tool"
        title="What size inverter do you need?"
        description="Start from a typical home or office, say how long outages last, then fine-tune the list. The sizing note on the right updates as you go."
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Inverter calculator", href: "/inverter-calculator" },
        ]}
      />
      <section className="container-page pb-20 lg:pb-28">
        <InverterCalculator whatsapp={contact.whatsapp} />
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why size it properly"
            title="The wrong size costs you either way"
            aside="A system that was guessed rather than sized is the usual cause of trips and short backup."
          />
          <RevealGroup as="div" className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { t: "Too small trips", b: "When the fridge, freezer and pump start together, an undersized inverter shuts off. That's usually the first sign." },
              { t: "Too big wastes money", b: "An oversized inverter costs more and draws more power doing nothing. Size it to what you'll actually run." },
              { t: "The battery sets the hours", b: "The inverter decides what can run at once. The battery decides for how long. Plan both." },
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
        title="Rather we sized it for you?"
        body="Send a photo of your fuse board and a list of what you run. We'll come back with a proper size and a price."
        whatsappText="Hello Admoltech, I'd like you to size an inverter system for me. Location: ___. Property type: ___. I can send photos of the fuse board."
        image="/images/inverters/inverter-battery-install.jpg"
      />
    </>
  );
}
