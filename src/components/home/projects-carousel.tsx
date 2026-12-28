"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Project } from "@/content/projects";
import { GeoTag } from "@/components/ui/geo-tag";
import { Reveal } from "@/components/motion/reveal";

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    // Sync once Embla has measured the slides (defaults above cover the first paint).
    const frame = requestAnimationFrame(update);
    embla.on("select", update).on("reInit", update);
    return () => {
      cancelAnimationFrame(frame);
      embla.off("select", update).off("reInit", update);
    };
  }, [embla, update]);

  return (
    <section className="bg-ink py-20 text-white lg:py-28">
      <div className="container-page">
        <SectionHeading
          tone="light"
          eyebrow="Recent work"
          title="Six jobs, with the photos to show for them"
          aside="Open any project for the full photo set, the date it was shot and the coordinates. Drag or use the arrows to browse."
        />

        <Reveal y={40} className="mt-12">
        <div className="overflow-hidden" ref={emblaRef}>
          <ul className="-ml-4 flex touch-pan-y">
            {projects.map((p) => (
              <li
                key={p.slug}
                className="min-w-0 shrink-0 grow-0 basis-[85%] pl-4 sm:basis-1/2 lg:basis-1/3"
              >
                <Link
                  href={`/projects/${p.slug}`}
                  className="group block overflow-hidden rounded-[var(--radius-card)] bg-ink-soft"
                >
                  <ViewTransition name={`project-${p.slug}`} share="morph" default="none">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={p.cover}
                      alt={p.coverAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-ink uppercase backdrop-blur">
                      {p.category}
                    </span>
                    <span className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-brand-500 opacity-0 transition-opacity group-hover:opacity-100">
                      <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </div>
                  </ViewTransition>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold">{p.title}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-white/60">
                      <MapPin aria-hidden className="size-3.5" />
                      {p.location}
                    </p>
                    <div className="mt-3 border-t border-white/10 pt-3">
                      <GeoTag geo={p.geo} tone="light" link={false} />
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>

        <div className="mt-10 flex items-center justify-between gap-4">
          <ButtonLink href="/projects" variant="outline-light" arrow>
            View all projects
          </ButtonLink>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              disabled={!canPrev}
              aria-label="Previous projects"
              className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10 disabled:opacity-30"
            >
              <ArrowLeft aria-hidden className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              disabled={!canNext}
              aria-label="Next projects"
              className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white/10 disabled:opacity-30"
            >
              <ArrowRight aria-hidden className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
