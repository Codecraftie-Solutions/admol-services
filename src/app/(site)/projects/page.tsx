import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/cards/project-card";
import { Gallery } from "@/components/media/gallery";
import { VideoCard } from "@/components/media/video-card";
import { CtaPanel } from "@/components/site/cta-panel";
import { projects } from "@/content/projects";
import { documentedStates, fieldGallery } from "@/content/gallery";
import { showcaseVideo } from "@/content/media";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Documented Admoltech projects across Nigeria — solar PV, solar street lights, road construction, electrical installation and solar-powered boreholes.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Real projects, documented on site."
        description={`GPS-stamped records of field work across ${documentedStates.length} states: ${documentedStates.join(", ")}.`}
        crumbs={[{ label: "Projects", href: "/projects" }]}
      />

      <section className="container-page pb-20 lg:pb-28">
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Video" title={showcaseVideo.title} />
            <p className="mt-4 text-sm leading-relaxed text-muted">{showcaseVideo.description}</p>
          </div>
          <div className="lg:col-span-8">
            <VideoCard
              video={{ ...showcaseVideo, title: showcaseVideo.label }}
              sizes="(min-width: 1024px) 66vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="container-page py-20 lg:py-28">
        <SectionHeading
          eyebrow="From the field"
          title="Site logistics, foundations and finished installations"
          aside="More from our crews — from moving poles by canoe to commissioning lights after dark. Select any image to enlarge it."
        />
        <div className="mt-12">
          <Gallery images={fieldGallery} columns={4} />
        </div>
      </section>

      <CtaPanel
        title="Have a project like these?"
        body="Share the location and scope. We’ll arrange a site assessment and a clear proposal."
      />
    </>
  );
}
