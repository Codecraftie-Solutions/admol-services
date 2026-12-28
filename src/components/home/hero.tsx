"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { GeoTag } from "@/components/ui/geo-tag";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export function Hero({ featured }: { featured: Project }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);

  return (
    <section ref={ref} className="container-page pt-3 sm:pt-4">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-ink">
        <motion.div className="absolute inset-0 -z-10" style={{ y: imageY, scale: imageScale }}>
          <Image
            src="/images/projects/kano-solar-aerial.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1280px) 1250px, 100vw"
            className="object-cover"
          />
        </motion.div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/25 lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/50 lg:to-ink/5"
        />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex min-h-[580px] flex-col justify-between gap-10 p-6 sm:p-10 lg:min-h-[660px] lg:p-14"
        >
          <div className="max-w-2xl pt-6 lg:pt-8">
            <motion.p
              variants={rise}
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-white/70 uppercase"
            >
              <span aria-hidden className="size-1.5 bg-sun-400" />
              {site.rcNumber} · Utako, Abuja
            </motion.p>
            <motion.h1
              variants={rise}
              className="mt-6 text-4xl leading-[1.04] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-[4.25rem]"
            >
              We install{" "}
              {/* Inline background underline: wraps line by line on narrow screens. */}
              <motion.span
                className="bg-gradient-to-r from-sun-400 to-sun-400 bg-no-repeat [box-decoration-break:clone] [background-position:0_92%]"
                initial={{ backgroundSize: "0% 0.12em" }}
                animate={{ backgroundSize: "100% 0.12em" }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
              >
                solar, water and road
              </motion.span>{" "}
              infrastructure across Nigeria.
            </motion.h1>
            <motion.p variants={rise} className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Every project on this site comes with the GPS stamp from the day our crew was there.
              Street lights in Osogbo, a borehole in Dushekoro, this solar field in Kano.
            </motion.p>
            <motion.div variants={rise} className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" arrow>
                Get a quote
              </ButtonLink>
              <ButtonLink href="/projects" variant="outline-light">
                See the work
              </ButtonLink>
            </motion.div>
          </div>

          <motion.div variants={rise} className="w-full max-w-sm self-start lg:self-end">
            <Link
              href={`/projects/${featured.slug}`}
              className="group block rounded-2xl bg-white/95 p-3 shadow-xl shadow-black/25 backdrop-blur transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-4">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                  <Image src={featured.cover} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-brand-600 uppercase">You&apos;re looking at</p>
                  <p className="mt-1 truncate text-sm font-semibold">
                    {featured.title}, {featured.location}
                  </p>
                  <GeoTag geo={featured.geo} link={false} className="mt-1" />
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <ArrowUpRight aria-hidden className="size-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
