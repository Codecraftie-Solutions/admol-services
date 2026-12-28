import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { InverterCalculator } from "@/components/tools/inverter-calculator";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata } from "@/lib/seo";
import { getSettings } from "@/sanity/settings";
import { site } from "@/content/site";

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
    </>
  );
}
