import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/content/projects";
import { GeoTag } from "@/components/ui/geo-tag";

export function ProjectCard({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-surface">
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase backdrop-blur">
          {project.category}
        </span>
        <span className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-brand-500 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <ArrowUpRight aria-hidden className="size-4" />
        </span>
      </div>
      </ViewTransition>
      <h3 className="mt-4 text-lg font-semibold tracking-tight group-hover:text-brand-600">
        {project.title}
      </h3>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
        <MapPin aria-hidden className="size-3.5" />
        {project.location}
      </p>
      <p className="mt-2 text-sm text-muted">{project.summary}</p>
      <div className="mt-3 border-t border-line pt-3">
        <GeoTag geo={project.geo} link={false} />
      </div>
    </Link>
  );
}
