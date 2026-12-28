"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

const DIGITS = "0123456789";

/**
 * Odometer-style text: each digit rolls up into place when it scrolls into view.
 * Screen readers get the plain text; the rolling columns are decorative.
 */
export function RollingNumber({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  let digitIndex = 0;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex">
        {[...text].map((ch, i) => {
          if (!/\d/.test(ch)) {
            return (
              <span key={i} className="inline-block h-[1.15em] align-bottom leading-[1.15em] whitespace-pre">
                {ch}
              </span>
            );
          }
          const d = Number(ch);
          const order = digitIndex++;
          return (
            <span key={i} className="relative inline-block h-[1.15em] overflow-hidden align-bottom leading-[1.15em]">
              {/* Invisible copy keeps the column exactly one glyph wide. */}
              <span className="invisible">{ch}</span>
              <motion.span
                className="absolute inset-x-0 top-0 flex flex-col"
                initial={{ y: `-${d * 1.15}em` }}
                animate={inView && !reduce ? { y: ["0em", `-${d * 1.15}em`] } : {}}
                transition={{ duration: 1.1, delay: order * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                {[...DIGITS].map((n) => (
                  <span key={n} className="h-[1.15em] leading-[1.15em]">
                    {n}
                  </span>
                ))}
              </motion.span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
