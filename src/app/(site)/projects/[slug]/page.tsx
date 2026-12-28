import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Gallery } from "@/components/media/gallery";
import { ProjectCard } from "@/components/cards/project-card";
import { CtaPanel } from "@/components/site/cta-panel";
import { getProjectBySlug, getProjects } from "@/sanity/projects";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { site } from "@/content/site";
import { ProjectSiteMap } from "@/components/map/site-map";
import { GeoTag } from "@/components/ui/geo-tag";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} in ${project.location}`,
    description: project.metaDescription,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const service = getService(project.service);
  const others = projects.filter((p) => p.slug !== slug).slice(0, 3);
  const photos = [{ src: project.cover, alt: project.coverAlt }, ...project.gallery];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.headline,
          description: project.metaDescription,
          url: `${site.url}/projects/${slug}`,
          image: photos.map((ph) => `${site.url}${ph.src}`),
          dateCreated: project.geo.date,
          genre: project.category,
          creator: { "@type": "GeneralContractor", "@id": `${site.url}/#business`, name: site.name },
          ...(service && { about: { "@type": "Service", name: service.name, url: `${site.url}/services/${service.slug}` } }),
          contentLocation: {
            "@type": "Place",
            name: project.location,
            address: { "@type": "PostalAddress", addressLocality: project.location.split(",")[0], addressCountry: "NG" },
            geo: { "@type": "GeoCoordinates", latitude: project.geo.lat, longitude: project.geo.lng },
          },
        }}
      />
      <PageHeader
        eyebrow={project.category}
        title={project.headline}
        description={project.summary}
        crumbs={[
          { label: "Projects", href: "/projects" },
          { label: `${project.title}, ${project.location}`, href: `/projects/${slug}` },
        ]}
        image={project.cover}
        imageAlt={project.coverAlt}
        geo={project.geo}
        transitionName={`project-${project.slug}`}
      />

      {/* Facts */}
      <section className="container-page pb-16">
        <RevealGroup as="div" stagger={0.05} className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-line ring-1 ring-line md:grid-cols-3 lg:grid-cols-6">
          {project.facts.map((f) => (
            <RevealItem as="div" key={f.label} className="bg-white p-5">
              <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">{f.label}</p>
              <p className="mt-2 text-sm font-medium">{f.value}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Overview + scope */}
      <section className="container-page pb-20 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">The job</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{project.overview}</p>
            <h3 className="mt-10 text-xl font-semibold">{project.scopeTitle}</h3>
            <p className="mt-3 text-base leading-relaxed text-muted">{project.scopeBody}</p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 lg:col-span-5 lg:col-start-8">
            <figure className="rounded-[var(--radius-card)] p-4 ring-1 ring-line sm:p-6">
              <figcaption className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Site location</span>
                <GeoTag geo={project.geo} />
              </figcaption>
              <ProjectSiteMap slug={project.slug} className="mt-4" />
              <p className="mt-2 text-xs text-muted">
                Grey dots are other sites our crews have photographed.
              </p>
            </figure>
            <div className="rounded-[var(--radius-card)] bg-surface p-6 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">What we did</p>
              <ul className="mt-5 space-y-4">
                {project.scope.map((s) => (
                  <li key={s} className="flex gap-3 text-sm">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                      <Check aria-hidden className="size-3" />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
              {service && (
                <Link
                  href={`/services/${service.slug}`}
                  className="group mt-8 flex items-center justify-between gap-4 rounded-xl bg-white p-4 ring-1 ring-line"
                >
                  <span>
                    <span className="block text-xs text-muted">The service behind this job</span>
                    <span className="mt-0.5 block font-medium group-hover:text-brand-600">{service.name}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-5 text-muted group-hover:text-brand-600" />
                </Link>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Photos" title={project.closingTitle} aside={project.closingBody} />
          <div className="mt-12">
            <Gallery images={photos} columns={photos.length > 4 ? 4 : 3} />
          </div>
        </div>
      </section>

      {/* More projects */}
      <section className="container-page py-20 lg:py-28">
        <SectionHeading eyebrow="Keep looking" title="Other projects" />
        <RevealGroup className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <RevealItem key={p.slug}>
              <ProjectCard project={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <CtaPanel
        title={`Need something like this in your area?`}
        body="Send the location and a few photos. We'll tell you what it would take and when we could visit."
      />
    </>
  );
}
