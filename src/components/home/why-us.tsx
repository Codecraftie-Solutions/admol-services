"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { values } from "@/content/home";
import { cn } from "@/lib/cn";

export function WhyUs() {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <section className="container-page py-20 lg:py-28">
      <SectionHeading
        eyebrow="Why Admoltech"
        title="Clear planning. Professional execution. Ongoing support."
        aside="The fundamentals that help energy, water, security and infrastructure projects succeed."
      />

      <ul className="mt-12 border-t border-line">
        {values.map((v, i) => {
          const isOpen = open === i;
          return (
            <li key={v.title} className="border-b border-line">
              <button
                type="button"
                id={`${id}-h-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p-${i}`}
                onClick={() => setOpen(i)}
                className="grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 text-left sm:grid-cols-[6rem_12rem_1fr_auto]"
              >
                <span className="text-xs text-muted tabular-nums">
                  {String(i + 1).padStart(3, "0")}
                </span>
                <span className="hidden text-xs text-muted sm:block">{v.eyebrow}</span>
                <span className="text-lg font-medium sm:text-xl">{v.title}</span>
                <span
                  className={cn(
                    "grid size-9 place-items-center rounded-full border transition-colors",
                    isOpen ? "border-brand-500 bg-brand-500 text-white" : "border-line",
                  )}
                >
                  <ArrowUpRight aria-hidden className="size-4" />
                </span>
              </button>
              <div
                id={`${id}-p-${i}`}
                role="region"
                aria-labelledby={`${id}-h-${i}`}
                hidden={!isOpen}
                className="pb-8"
              >
                <div className="grid gap-6 sm:grid-cols-[6rem_12rem_1fr] sm:gap-4">
                  <div className="relative col-span-1 aspect-[4/3] overflow-hidden rounded-xl sm:col-span-2 sm:col-start-1">
                    <Image
                      src={v.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 18rem, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-end gap-5">
                    <p className="max-w-lg text-base leading-relaxed text-muted">{v.body}</p>
                    <div>
                      <ButtonLink href="/contact" size="sm" variant="dark">
                        Discuss your project
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
