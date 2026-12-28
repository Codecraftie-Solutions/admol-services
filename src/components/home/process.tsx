"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-heading";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { processSteps } from "@/content/home";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Process() {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <section className="container-page py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <Eyebrow>How a job runs</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Four steps, the same on every job.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Whether it&apos;s one inverter or an estate&apos;s worth of street lights, you&apos;ll know
              what happens next and who&apos;s responsible for it.
            </p>
          </Reveal>

          <div className="mt-10 flex items-center gap-4">
            <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-line" aria-hidden>
              <motion.div
                className="h-full origin-left rounded-full bg-brand-500"
                initial={false}
                animate={{ scaleX: open < 0 ? 0 : (open + 1) / processSteps.length }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </div>
            <p className="font-mono text-[11px] text-muted tabular-nums" aria-live="polite">
              {open < 0 ? "0" : open + 1} / {processSteps.length}
            </p>
          </div>
          <ul className="mt-2">
            {processSteps.map((step, i) => {
              const isOpen = open === i;
              return (
                <li key={step.title} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      id={`${id}-h-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`${id}-p-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="group flex w-full items-center gap-5 py-5 text-left"
                    >
                      <span
                        className={cn(
                          "font-mono text-xs tabular-nums transition-colors",
                          isOpen ? "text-brand-600" : "text-muted",
                        )}
                      >
                        Step {i + 1}
                      </span>
                      <span className="flex-1 text-base font-medium">{step.title}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className={cn(
                          "grid size-7 place-items-center rounded-full border transition-colors",
                          isOpen ? "border-brand-500 bg-brand-500 text-white" : "border-line group-hover:border-ink",
                        )}
                      >
                        <Plus aria-hidden className="size-3.5" />
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${id}-p-${i}`}
                        role="region"
                        aria-labelledby={`${id}-h-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pr-12 pb-5 pl-[4.5rem] text-sm leading-relaxed text-muted">{step.body}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>

        <ImageReveal className="relative min-h-[440px] overflow-hidden rounded-[var(--radius-card)] lg:col-span-6">
          <Image
            src="/images/field/osogbo-pole-installation.jpg"
            alt="Admoltech crew raising a street-light pole in Osogbo"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </ImageReveal>
      </div>
    </section>
  );
}
