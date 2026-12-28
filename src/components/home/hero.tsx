"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { GeoTag } from "@/components/ui/geo-tag";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;
const SLIDE_MS = 5000;

/** Each headline word is backed by a real project: the photo, card and underline move together. */
const SLIDES = [
  { word: "solar", label: "Solar", slug: "solar-pv-tudun-wada-kano", photo: "/images/projects/kano-solar-aerial.jpg" },
  { word: "water", label: "Water", slug: "solar-borehole-dushekoro", photo: "/images/projects/dushekoro-borehole.jpeg" },
  { word: "road", label: "Roads", slug: "road-construction-essien-udim", photo: "/images/projects/essien-udim-road-2.jpeg" },
] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

function Word({ text, active }: { text: string; active: boolean }) {
  return (
    <span className="relative inline-block">
      {text}
      {active && (
        <motion.span
          layoutId="hero-underline"
          aria-hidden
          className="absolute inset-x-0 -bottom-[0.06em] h-[0.08em] rounded-full bg-sun-400"
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
        />
      )}
    </span>
  );
}

export function Hero({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = SLIDES.map((s) => {
    const p = projects.find((x) => x.slug === s.slug);
    return { ...s, project: p, photo: p?.cover ?? s.photo };
  });
  const current = slides[index];

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, reduce, slides.length]);

  return (
    <section
      className="container-page pt-3 sm:pt-4"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative isolate grid gap-8 overflow-hidden rounded-[1.75rem] bg-[#06190f] p-5 text-white sm:p-8 lg:min-h-[min(640px,calc(100svh-7rem))] lg:grid-cols-12 lg:gap-10 lg:p-10"
      >
        {/* Survey grid: faint lat/long lines, fading out towards the photo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_80%_at_15%_50%,black,transparent)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-[520px] rounded-full bg-brand-400/15 blur-3xl"
        />

        {/* Copy */}
        <div className="flex flex-col justify-center lg:col-span-6 lg:py-6 xl:col-span-6">
          <motion.p
            variants={rise}
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-white/60 uppercase"
          >
            <span aria-hidden className="size-1.5 bg-sun-400" />
            {site.rcNumber} · Utako, Abuja
          </motion.p>
          <motion.h1
            variants={rise}
            className="mt-5 text-[2.35rem] leading-[1.06] font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem] xl:text-[3.6rem]"
          >
            We install <Word text="solar" active={current.word === "solar"} />,{" "}
            <Word text="water" active={current.word === "water"} /> and{" "}
            <Word text="road" active={current.word === "road"} /> infrastructure across Nigeria.
          </motion.h1>
          <motion.p variants={rise} className="mt-5 max-w-md text-base leading-relaxed text-white/75">
            Every project on this site carries the GPS stamp from the day our crew was on site.
          </motion.p>
          <motion.div variants={rise} className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="sun" arrow>
              Get a quote
            </ButtonLink>
            <ButtonLink href="/projects" variant="outline-light">
              See the work
            </ButtonLink>
          </motion.div>
        </div>

        {/* Proof panel */}
        <motion.div variants={rise} className="flex flex-col gap-3 lg:col-span-6 xl:col-span-6">
          <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-[1.25rem] bg-white/5 sm:min-h-[380px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={current.photo}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.8 }, scale: { duration: SLIDE_MS / 1000 + 1, ease: "linear" } }}
              >
                <Image
                  src={current.photo}
                  alt={current.project?.coverAlt ?? ""}
                  fill
                  preload={index === 0}
                  fetchPriority={index === 0 ? "high" : undefined}
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Live card for the slide on screen */}
            {current.project && (
              <Link
                href={`/projects/${current.project.slug}`}
                className="group absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl bg-white/95 p-3 text-ink shadow-xl shadow-black/25 backdrop-blur transition-transform hover:-translate-y-0.5 sm:inset-x-4 sm:bottom-4"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.slug}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="min-w-0 flex-1"
                  >
                    <p className="font-mono text-[10px] tracking-[0.14em] text-brand-600 uppercase">You&apos;re looking at</p>
                    <p className="mt-0.5 truncate text-sm font-semibold">
                      {current.project.title}, {current.project.location}
                    </p>
                    <GeoTag geo={current.project.geo} link={false} className="mt-0.5" />
                  </motion.div>
                </AnimatePresence>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <ArrowUpRight aria-hidden className="size-4" />
                </span>
              </Link>
            )}
          </div>

          {/* Slide tabs */}
          <div role="tablist" aria-label="Featured work" className="grid grid-cols-3 gap-2">
            {slides.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIndex(i)}
                  className="group text-left"
                >
                  <span className="block h-0.5 overflow-hidden rounded-full bg-white/15">
                    {active && (
                      <motion.span
                        key={`${index}-${paused}`}
                        className="block h-full origin-left bg-sun-400"
                        initial={{ scaleX: reduce || paused ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: reduce || paused ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                  <span
                    className={cn(
                      "mt-2 block font-mono text-[11px] tracking-[0.14em] uppercase transition-colors",
                      active ? "text-white" : "text-white/45 group-hover:text-white/75",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")} {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
