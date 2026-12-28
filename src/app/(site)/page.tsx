import { Hero } from "@/components/home/hero";
import { AboutStats } from "@/components/home/about-stats";
import { Solutions } from "@/components/home/solutions";
import { Process } from "@/components/home/process";
import { ProjectsCarousel } from "@/components/home/projects-carousel";
import { FieldLogistics } from "@/components/home/field-logistics";
import { CalculatorPromo } from "@/components/home/calculator-promo";
import { SiteMarquee } from "@/components/home/site-marquee";
import { Insights } from "@/components/home/insights";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { JsonLd } from "@/components/site/json-ld";
import { MediaSection } from "@/components/media/media-section";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/content/services";
import { getProjects, getSitesAndStates } from "@/sanity/projects";
import { getSettings } from "@/sanity/settings";

export const metadata: Metadata = pageMetadata({
  title: "Admoltech Services Ltd. | Solar & Infrastructure Abuja",
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default async function HomePage() {
  const [projects, { sites, states: documentedStates }, contact] = await Promise.all([
    getProjects(),
    getSitesAndStates(),
    getSettings(),
  ]);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "GeneralContractor",
          "@id": `${site.url}/#business`,
          name: site.name,
          url: site.url,
          logo: `${site.url}/brand/admoltech-logo.png`,
          image: `${site.url}/images/projects/kano-solar-aerial.jpg`,
          telephone: contact.phones[0]?.href.replace("tel:", ""),
          email: contact.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: contact.address,
            addressLocality: "Abuja",
            addressCountry: "NG",
          },
          ...(contact.hours && { openingHours: contact.hours }),
          founder: { "@type": "Person", name: "Ademola Adedeji", jobTitle: "Founder & CEO" },
          areaServed: [
            { "@type": "Country", name: "Nigeria" },
            ...documentedStates.map((s) => ({ "@type": "AdministrativeArea", name: s === "FCT" ? "Federal Capital Territory" : `${s} State` })),
          ],
          knowsAbout: services.map((s) => s.name),
          identifier: { "@type": "PropertyValue", propertyID: "CAC RC", value: "8095737" },
          sameAs: contact.social.map((s) => s.href),
          makesOffer: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
          })),
        }}
      />
      <Hero featured={projects[0]} />
      <SiteMarquee sites={sites} />
      <AboutStats />
      <Solutions />
      <CalculatorPromo />
      <Process />
      <ProjectsCarousel projects={projects} />
      <FieldLogistics />
      <MediaSection />
      <Insights />
      <TestimonialsSection />
    </>
  );
}
