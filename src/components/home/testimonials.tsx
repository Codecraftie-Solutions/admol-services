"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Testimonial } from "@/content/home";
import { Eyebrow } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const [i, setI] = useState(0);
  if (testimonials.length === 0) return null;
  const t = testimonials[i];
  const go = (d: number) => setI((i + d + testimonials.length) % testimonials.length);

  return (
    <section className="container-page py-20 lg:py-28">
      <Reveal className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
          <Eyebrow>From clients</Eyebrow>
          <p className="font-mono text-xs text-muted tabular-nums">
            {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </p>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pt-10"
          >
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-50 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-brand-700 uppercase">
                {t.service}
              </span>
              {t.draft && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                  Draft: hidden on the live site until replaced
                </span>
              )}
            </div>
            <blockquote aria-live="polite" className="text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-8 text-sm">
              <span className="font-medium">{t.name}</span>
              <span className="text-muted"> · {t.role}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        {testimonials.length > 1 && (
          <div className="mt-10 flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-ink"
            >
              <ArrowLeft aria-hidden className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-ink"
            >
              <ArrowRight aria-hidden className="size-4" />
            </button>
          </div>
        )}
      </Reveal>
    </section>
  );
}
