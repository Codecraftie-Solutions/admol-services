"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/content/home";

export function Testimonials() {
  const [i, setI] = useState(0);
  if (testimonials.length === 0) return null;
  const t = testimonials[i];
  const go = (d: number) => setI((i + d + testimonials.length) % testimonials.length);

  return (
    <section className="container-page py-20 lg:py-28">
      <figure className="mx-auto max-w-3xl text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-brand-50 text-brand-600">
          <Quote aria-hidden className="size-5" />
        </span>
        {t.placeholder && (
          <p className="mt-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
            Sample — replace with a real client quote
          </p>
        )}
        <blockquote
          aria-live="polite"
          className="mt-6 text-xl leading-relaxed font-medium tracking-tight text-balance sm:text-2xl"
        >
          “{t.quote}”
        </blockquote>
        <figcaption className="mt-6 text-sm">
          <span className="font-medium">{t.name}</span>
          <span className="text-muted"> · {t.role}</span>
        </figcaption>
        {testimonials.length > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid size-10 place-items-center rounded-full border border-line hover:border-ink"
            >
              <ArrowLeft aria-hidden className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid size-10 place-items-center rounded-full border border-line hover:border-ink"
            >
              <ArrowRight aria-hidden className="size-4" />
            </button>
          </div>
        )}
      </figure>
    </section>
  );
}
