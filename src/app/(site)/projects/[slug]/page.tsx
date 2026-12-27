import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Gallery } from "@/components/media/gallery";
import { ProjectCard } from "@/components/cards/project-card";
import { CtaPanel } from "@/components/site/cta-panel";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title} in ${project.location}`;
  return {
    title,
    description: project.metaDescription,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title, description: project.metaDescription, images: [{ url: project.cover, alt: project.coverAlt }] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const service = getService(project.service);
  const others = projects.filter((p) => p.slug !== slug).slice(0, 3);
  const photos = [{ src: project.cover, alt: project.coverAlt }, ...project.gallery];

  return (
    <>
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
      />

      {/* Facts */}
      <section className="container-page pb-16">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-line ring-1 ring-line md:grid-cols-3 lg:grid-cols-6">
          {project.facts.map((f) => (
            <div key={f.label} className="bg-white p-5">
              <dt className="text-xs text-muted">{f.label}</dt>
              <dd className="mt-2 text-sm font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Overview + scope */}
      <section className="container-page pb-20 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Project overview</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{project.overview}</p>
            <h3 className="mt-10 text-xl font-semibold">{project.scopeTitle}</h3>
            <p className="mt-3 text-base leading-relaxed text-muted">{project.scopeBody}</p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-[var(--radius-card)] bg-surface p-6 sm:p-8">
              <p className="text-sm font-medium">Work documented</p>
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
                    <span className="block text-xs text-muted">Related service</span>
                    <span className="mt-0.5 block font-medium group-hover:text-brand-600">{service.name}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-5 text-muted group-hover:text-brand-600" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Gallery" title={project.closingTitle} aside={project.closingBody} />
          <div className="mt-12">
            <Gallery images={photos} columns={photos.length > 4 ? 4 : 3} />
          </div>
        </div>
      </section>

      {/* More projects */}
      <section className="container-page py-20 lg:py-28">
        <SectionHeading eyebrow="More work" title="Other projects" />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
      </section>

      <CtaPanel
        title="Planning similar work?"
        body="Tell us the location and requirement — we’ll review it and arrange the next practical step."
      />
    </>
  );
}
