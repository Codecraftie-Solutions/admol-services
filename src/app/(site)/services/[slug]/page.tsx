import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Gallery } from "@/components/media/gallery";
import { ProjectCard } from "@/components/cards/project-card";
import { CtaPanel } from "@/components/site/cta-panel";
import { JsonLd } from "@/components/site/json-ld";
import { getService, services } from "@/content/services";
import { getProjects } from "@/sanity/projects";
import { serviceGalleries } from "@/content/gallery";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { CalculatorPromo } from "@/components/home/calculator-promo";
import { ImageReveal, Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const gallery = serviceGalleries[slug] ?? [];
  const relatedProjects = (await getProjects()).filter((p) => p.service === slug);
  const related = service.related
    .map((r) => getService(r))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          url: `${site.url}/services/${slug}`,
          image: `${site.url}${service.image}`,
          description: service.metaDescription,
          areaServed: { "@type": "Country", name: "Nigeria" },
          provider: { "@type": "GeneralContractor", "@id": `${site.url}/#business`, name: site.name },
        }}
      />
      <PageHeader
        eyebrow={service.category}
        title={service.metaTitle}
        description={service.tagline}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.name, href: `/services/${slug}` },
        ]}
      >
        <div className="mt-6">
          <ButtonLink href="/contact" arrow>
            {service.ctaLabel}
          </ButtonLink>
        </div>
      </PageHeader>

      {/* Intro */}
      <section className="container-page pb-20 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ImageReveal radius="1.75rem" className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-surface lg:aspect-auto lg:min-h-[480px]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </ImageReveal>
          <Reveal delay={0.1} className="flex flex-col justify-center">
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {service.headline}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              {service.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3 text-sm">
                  <Check aria-hidden className="size-4 shrink-0 text-brand-500" />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="How we do it" title={service.approachTitle} aside={service.approachIntro} />
          <RevealGroup as="ul" className="mt-12 grid gap-4 md:grid-cols-3">
            {service.steps.map((step, i) => (
              <RevealItem key={step.title} className="rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-line sm:p-8">
                <span className="font-mono text-xs text-brand-600 tabular-nums">Step {i + 1}</span>
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {slug === "inverter-installation-abuja" && <CalculatorPromo />}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="container-page py-20 lg:py-28">
          <SectionHeading
            eyebrow="Photos"
            title="Our installations"
            aside="Taken by our crews on site. Tap a photo to enlarge it."
          />
          <div className="mt-12">
            <Gallery images={gallery} columns={4} />
          </div>
        </section>
      )}

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section className="container-page pb-20 lg:pb-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Projects" title="Jobs we've done like this" className="flex-1" />
            <ButtonLink href="/projects" variant="outline" size="sm" arrow>
              All projects
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Applications + related services */}
      <section className="border-t border-line py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Where it fits</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance">
              {service.applicationsTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{service.applications}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {["inverter-installation-abuja", "solar-powered-boreholes-abuja", "solar-street-light-installation-abuja", "cctv-installation-abuja"].includes(slug) && (
              <Link
                href="/maintenance-plans"
                className="group mb-8 flex items-center justify-between gap-4 rounded-xl bg-brand-50 p-4 ring-1 ring-brand-100"
              >
                <span>
                  <span className="block text-sm font-medium">Keep it running: maintenance plans</span>
                  <span className="mt-0.5 block text-xs text-muted">Scheduled visits after installation</span>
                </span>
                <ArrowUpRight aria-hidden className="size-5 text-brand-600" />
              </Link>
            )}
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Often paired with</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/services/${r.slug}`}
                    className="group flex items-center justify-between gap-6 py-5"
                  >
                    <span>
                      <span className="block font-medium group-hover:text-brand-600">{r.name}</span>
                      <span className="mt-1 block text-sm text-muted">{r.summary}</span>
                    </span>
                    <ArrowUpRight aria-hidden className="size-5 shrink-0 text-muted group-hover:text-brand-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaPanel
        title={service.ctaTitle}
        body={service.ctaBody}
        label={service.ctaLabel}
        whatsappText={service.whatsappMessage}
      />
    </>
  );
}
