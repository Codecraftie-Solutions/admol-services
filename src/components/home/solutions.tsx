"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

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
          eyebrow="Solutions"
          title="Services for every site we work on"
          aside="Standalone installations or part of a wider contract — each service is planned around the location, the load and how the finished system will be used."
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
                "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
                i === index
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-muted hover:border-ink hover:text-ink",
              )}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          className="mt-6 grid overflow-hidden rounded-[var(--radius-card)] bg-white shadow-sm ring-1 ring-line lg:grid-cols-2"
        >
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px]">
            <Image
              key={active.image}
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col p-6 sm:p-10">
            <p className="text-xs font-medium tracking-wide text-brand-600 uppercase">
              {active.category}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              {active.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{active.summary}</p>
            <div className="mt-6">
              <ButtonLink href={`/services/${active.slug}`} size="sm" arrow>
                Explore {active.shortName.toLowerCase()}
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
          </div>
        </div>
      </div>
    </section>
  );
}
