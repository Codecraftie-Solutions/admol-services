"use client";

import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import type { Site } from "@/content/sites";
import { ScrambleText } from "@/components/motion/scramble-text";
import { CountUp } from "@/components/motion/count-up";

/** Pixels per second when the page is still. */
const BASE_SPEED = 70;

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

function Row({ sites, hidden = false }: { sites: Site[]; hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {sites.map((s) => (
        <li key={`${s.place}-${s.state}`} className="flex items-center gap-3 pr-10 whitespace-nowrap">
          <span className="text-lg font-medium tracking-tight sm:text-xl">
            {s.place}
            <span className="text-muted">, {s.state}</span>
          </span>
          {s.geo && (
            <ScrambleText
              className="font-mono text-[11px] text-muted"
              text={`${s.geo.lat.toFixed(3)}°N ${s.geo.lng.toFixed(3)}°E`}
              duration={1200}
            />
          )}
          {/* GPS "ping" separator */}
          <span aria-hidden className="relative ml-7 grid size-2.5 place-items-center">
            <span className="absolute -inset-0.5 animate-ping rounded-full bg-sun-400 motion-reduce:animate-none" />
            <span className="size-1.5 rounded-full bg-brand-500" />
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Endless strip of real site locations. Drifts on its own, speeds up with scrolling and
 * reverses when scrolling up; slows (but keeps moving) on hover. Static for reduced motion.
 */
export function SiteMarquee({ sites }: { sites: Site[] }) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  // Scrolling at ~1000px/s adds 4x speed; sign follows scroll direction.
  const boost = useTransform(smoothVelocity, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    const track = trackRef.current;
    if (reduce || !track) return;
    const half = track.scrollWidth / 2;
    if (!half) return;

    const b = boost.get();
    if (b < -0.05) direction.current = -1;
    else if (b > 0.05) direction.current = 1;

    const speed = BASE_SPEED * (hovered ? 0.25 : 1) * (1 + Math.abs(b));
    const moveBy = direction.current * speed * (delta / 1000);
    x.set(wrap(-half, 0, x.get() - moveBy));
  });

  return (
    <section aria-label="Places we have worked" className="border-b border-line py-6">
      <div className="container-page mb-4 flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
          <span aria-hidden className="relative grid size-2 place-items-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand-400/60 motion-reduce:animate-none" />
            <span className="size-1.5 rounded-full bg-brand-400" />
          </span>
          Sites on record
        </p>
        <p className="font-mono text-[11px] text-muted">
          <CountUp value={sites.length} /> locations · GPS-stamped
        </p>
      </div>
      <div
        className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <motion.div ref={trackRef} className="flex" style={{ x }}>
          <Row sites={sites} />
          <Row sites={sites} hidden />
        </motion.div>
      </div>
    </section>
  );
}
