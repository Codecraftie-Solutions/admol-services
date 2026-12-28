"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * "GPS lock" effect: digits cycle randomly, then settle left to right into the real value.
 * The server renders the final text, so content and SEO never depend on the animation.
 */
export function ScrambleText({
  text,
  duration = 900,
  className,
}: {
  text: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!inView || reduce || !el) return;
    const chars = [...text];
    const digitIdx = chars.flatMap((c, i) => (/\d/.test(c) ? [i] : []));
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const settled = Math.floor(t * digitIdx.length);
      const out = [...chars];
      digitIdx.forEach((idx, n) => {
        if (n >= settled) out[idx] = String(Math.floor(Math.random() * 10));
      });
      el.textContent = out.join("");
      if (t < 1) frame = requestAnimationFrame(tick);
      else el.textContent = text;
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.textContent = text;
    };
  }, [inView, reduce, text, duration]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
