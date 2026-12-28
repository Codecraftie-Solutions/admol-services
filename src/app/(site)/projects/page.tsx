import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/cards/project-card";
import { Gallery } from "@/components/media/gallery";
import { VideoCard } from "@/components/media/video-card";
import { CtaPanel } from "@/components/site/cta-panel";
import { fieldGallery } from "@/content/gallery";
import { getProjects, getSitesAndStates } from "@/sanity/projects";
import { showcaseVideo } from "@/content/media";
import { ProjectsOverviewMap } from "@/components/map/site-map";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Solar, Electrical & Road Projects in Nigeria",
  description: "Admoltech projects with photos, dates and GPS coordinates: solar PV in Kano, street lights in Osogbo and Lugbe, roads in Akwa Ibom and more.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const [projects, { states: documentedStates }] = await Promise.all([getProjects(), getSitesAndStates()]);
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Work we can show you."
        description={`Each project lists where and when the photos were taken, straight from our crew's GPS camera. ${documentedStates.length} states so far: ${documentedStates.join(", ")}.`}
        crumbs={[{ label: "Projects", href: "/projects" }]}
      />

      <section className="container-page pb-20 lg:pb-28">
        <div className="grid items-center gap-10 rounded-[1.75rem] bg-surface p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              layout="stack"
              eyebrow="Where we've worked"
              title="From Kano to Akwa Ibom"
              aside="Green pins are the projects below. Hover a pin to see the place, click to open the project. Grey dots are other sites with GPS-stamped photos."
            />
          </div>
          <div className="lg:col-span-7">
            <ProjectsOverviewMap className="mx-auto max-w-xl" />
          </div>
        </div>
      </section>

      <section className="container-page pb-20 lg:pb-28">
        <RevealGroup className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <RevealItem key={p.slug}>
              <ProjectCard project={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <SectionHeading layout="stack" eyebrow="Video" title={showcaseVideo.title} aside={showcaseVideo.description} />
          </div>
          <Reveal delay={0.1} className="lg:col-span-8">
            <VideoCard
              video={{ ...showcaseVideo, title: showcaseVideo.label }}
              sizes="(min-width: 1024px) 66vw, 100vw"
            />
          </Reveal>
        </div>
      </section>

      <section className="container-page py-20 lg:py-28">
        <SectionHeading
          eyebrow="More photos"
          title="Deliveries, foundations and finished lights"
          aside="From jobs that aren't written up as projects yet. Tap any photo to enlarge it."
        />
        <div className="mt-12">
          <Gallery images={fieldGallery} columns={4} />
        </div>
      </section>

      <CtaPanel
        title="Want your site on this page next?"
        body="Send the location and a few photos of the site. We'll tell you what the job needs and arrange a visit."
      />
    </>
  );
}
