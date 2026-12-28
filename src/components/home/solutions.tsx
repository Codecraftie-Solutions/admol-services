"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Solutions() {
  const [index, setIndex] = useState(0);
  const id = useId();
  const active = services[index];

  function onKeyDown(e: React.KeyboardEvent) {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + services.length) % services.length;
    setIndex(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Services"
          title="What we install and build"
          aside="Most jobs combine two or three of these: a borehole with its own solar supply, or street lights along a new estate road."
        />

        <div
          role="tablist"
          aria-label="Services"
          onKeyDown={onKeyDown}
          className="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {services.map((s, i) => (
            <button
              key={s.slug}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === index}
              aria-controls={`${id}-panel`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              className={cn(
                "relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors",
                i === index ? "text-white" : "bg-white text-muted ring-1 ring-line hover:text-ink",
              )}
            >
              {i === index && (
                <motion.span
                  layoutId={`${id}-pill`}
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative">{s.name}</span>
            </button>
          ))}
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          className="mt-6 grid overflow-hidden rounded-[var(--radius-card)] bg-white shadow-sm ring-1 ring-line lg:grid-cols-2"
        >
          <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[460px]">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={active.image}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="flex flex-col p-6 sm:p-10"
            >
              <p className="font-mono text-[11px] tracking-[0.14em] text-brand-600 uppercase">{active.category}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{active.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{active.summary}</p>
              <div className="mt-6">
                <ButtonLink href={`/services/${active.slug}`} size="sm" arrow>
                  More on {active.shortName.toLowerCase()}
                </ButtonLink>
              </div>
              <ul className="mt-auto divide-y divide-line border-t border-line pt-2 text-sm">
                {active.benefits.map((b) => (
                  <li key={b} className="flex items-center justify-between gap-4 py-3">
                    {b}
                    <Check aria-hidden className="size-4 shrink-0 text-brand-500" />
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
