"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-heading";
import { process } from "@/content/home";

export function Process() {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <section className="container-page py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            From first site visit to a system that&apos;s handed over and supported.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            The same disciplined sequence runs across every service — so you always know
            what happens next.
          </p>

          <ul className="mt-10 border-t border-line">
            {process.map((step, i) => {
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
                      className="flex w-full items-center gap-5 py-5 text-left"
                    >
                      <span className="w-8 text-xs text-muted tabular-nums">
                        {String(i + 1).padStart(3, "0")}
                      </span>
                      <span className="flex-1 text-base font-medium">{step.title}</span>
                      <span className="grid size-7 place-items-center rounded-full border border-line">
                        {isOpen ? (
                          <Minus aria-hidden className="size-3.5" />
                        ) : (
                          <Plus aria-hidden className="size-3.5" />
                        )}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${id}-p-${i}`}
                    role="region"
                    aria-labelledby={`${id}-h-${i}`}
                    hidden={!isOpen}
                    className="pr-12 pb-5 pl-13 text-sm leading-relaxed text-muted"
                  >
                    {step.body}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-[var(--radius-card)] lg:col-span-6">
          <Image
            src="/images/projects/ife-transformer.jpeg"
            alt="Admoltech technicians installing a transformer in Ife, Osun"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
