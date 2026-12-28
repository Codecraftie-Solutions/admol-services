import { Hero } from "@/components/home/hero";
import { AboutStats } from "@/components/home/about-stats";
import { Solutions } from "@/components/home/solutions";
import { Process } from "@/components/home/process";
import { ProjectsCarousel } from "@/components/home/projects-carousel";
import { FieldLogistics } from "@/components/home/field-logistics";
import { SiteMarquee } from "@/components/home/site-marquee";
import { Insights } from "@/components/home/insights";
import { Testimonials } from "@/components/home/testimonials";
import { JsonLd } from "@/components/site/json-ld";
import { MediaSection } from "@/components/media/media-section";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { visibleTestimonials } from "@/content/home";
import { services } from "@/content/services";
import { documentedStates } from "@/content/gallery";

export const metadata: Metadata = pageMetadata({
  title: "Admoltech Services Ltd. | Solar & Infrastructure Abuja",
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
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
          telephone: "+2349060704168",
          email: site.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Suite B9, Abraham Plaza, Beside ABC Transport, Utako",
            addressLocality: "Abuja",
            addressCountry: "NG",
          },
          founder: { "@type": "Person", name: "Ademola Adedeji", jobTitle: "Founder & CEO" },
          areaServed: [
            { "@type": "Country", name: "Nigeria" },
            ...documentedStates.map((s) => ({ "@type": "AdministrativeArea", name: s === "FCT" ? "Federal Capital Territory" : `${s} State` })),
          ],
          knowsAbout: services.map((s) => s.name),
          identifier: { "@type": "PropertyValue", propertyID: "CAC RC", value: "8095737" },
          sameAs: site.social.map((s) => s.href),
          makesOffer: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
          })),
        }}
      />
      <Hero />
      <SiteMarquee />
      <AboutStats />
      <Solutions />
      <Process />
      <ProjectsCarousel />
      <FieldLogistics />
      <MediaSection />
      <Insights />
      <Testimonials testimonials={visibleTestimonials()} />
    </>
  );
}
