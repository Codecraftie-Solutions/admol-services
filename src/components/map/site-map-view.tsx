"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

export type MapPoint = {
  x: number;
  y: number;
  label: string;
  sublabel?: string;
  href?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** Teardrop pin with its tip at (0, 0). */
const PIN = "M0 0 C-2 -6 -9 -11 -9 -18 A9 9 0 1 1 9 -18 C9 -11 2 -6 0 0 Z";

/**
 * Animated SVG map. `active` pins drop in one after another; `points` are quieter context dots.
 * Everything is static (fully drawn) for reduced-motion visitors and before hydration.
 */
export function SiteMapView({
  outline,
  width,
  height,
  points,
  active,
  crosshair = false,
  className,
}: {
  outline: string;
  width: number;
  height: number;
  points: MapPoint[];
  active: MapPoint[];
  crosshair?: boolean;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const play = inView || reduce;
  const [hover, setHover] = useState<number | null>(null);

  const pinDelay = (i: number) => (reduce ? 0 : 1.1 + i * 0.18);
  const single = active.length === 1 ? active[0] : null;

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${width} ${height}`}
      className={cn("h-auto w-full overflow-visible", className)}
      role="img"
      aria-label={
        single
          ? `Map of Nigeria marking ${single.label}`
          : `Map of Nigeria marking ${active.length} project locations`
      }
    >
      <defs>
        <pattern id="map-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-line" />
        </pattern>
        <clipPath id="map-clip">
          <path d={outline} />
        </clipPath>
      </defs>

      {/* Country: fill fades in, outline draws */}
      <motion.path
        d={outline}
        className="fill-brand-50"
        initial={{ opacity: 0 }}
        animate={play ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: reduce ? 0 : 0.5 }}
      />
      <rect width={width} height={height} fill="url(#map-grid)" clipPath="url(#map-clip)" opacity={0.7} />
      <motion.path
        d={outline}
        fill="none"
        className="stroke-brand-500"
        strokeWidth={1.4}
        strokeLinejoin="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={play ? { pathLength: 1 } : {}}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />

      {/* Crosshair through the single active site */}
      {crosshair && single && (
        <g className="stroke-sky-600" strokeWidth={0.8} strokeDasharray="3 4">
          <motion.line
            x1={0}
            x2={width}
            y1={single.y}
            y2={single.y}
            initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
            animate={play ? { pathLength: 1, opacity: 0.7 } : {}}
            transition={{ duration: 0.9, delay: reduce ? 0 : 1.2, ease: EASE }}
          />
          <motion.line
            y1={0}
            y2={height}
            x1={single.x}
            x2={single.x}
            initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
            animate={play ? { pathLength: 1, opacity: 0.7 } : {}}
            transition={{ duration: 0.9, delay: reduce ? 0 : 1.3, ease: EASE }}
          />
        </g>
      )}

      {/* Context dots */}
      {points.map((p, i) => (
        <motion.circle
          key={`pt-${p.label}`}
          cx={p.x}
          cy={p.y}
          r={3}
          className="fill-ink/35"
          initial={{ scale: reduce ? 1 : 0 }}
          animate={play ? { scale: 1 } : {}}
          transition={{ delay: reduce ? 0 : 0.9 + i * 0.05, type: "spring", stiffness: 500, damping: 20 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <title>{p.label}</title>
        </motion.circle>
      ))}

      {/* Active pins */}
      {active.map((p, i) => {
        const showLabel = single !== null || hover === i;
        const labelLeft = p.x > width * 0.62;
        const pin = (
          <g
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover((h) => (h === i ? null : h))}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
          >
            {/* Ripple */}
            {!reduce && (
              <motion.circle
                cx={p.x}
                cy={p.y}
                r={6}
                className="fill-sun-400"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={play ? { scale: [0.4, 3.2], opacity: [0.75, 0] } : {}}
                transition={{ delay: pinDelay(i) + 0.4, duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            )}
            <circle cx={p.x} cy={p.y} r={2.5} className="fill-brand-700" />
            <motion.g
              initial={{ y: reduce ? 0 : -60, opacity: reduce ? 1 : 0 }}
              animate={play ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: pinDelay(i), type: "spring", stiffness: 380, damping: 16 }}
            >
              <path
                d={PIN}
                transform={`translate(${p.x} ${p.y})`}
                className="fill-brand-500 stroke-white"
                strokeWidth={1.5}
              />
              <circle cx={p.x} cy={p.y - 18} r={3.2} className="fill-sun-400" />
            </motion.g>
            {showLabel && (
              <motion.g
                initial={{ opacity: 0, x: labelLeft ? 6 : -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: single ? pinDelay(i) + 0.35 : 0, duration: 0.4 }}
              >
                <text
                  x={labelLeft ? p.x - 14 : p.x + 14}
                  y={p.y - 20}
                  textAnchor={labelLeft ? "end" : "start"}
                  className="fill-ink text-[13px] font-semibold"
                >
                  {p.label}
                </text>
                {p.sublabel && (
                  <text
                    x={labelLeft ? p.x - 14 : p.x + 14}
                    y={p.y - 6}
                    textAnchor={labelLeft ? "end" : "start"}
                    className="fill-muted font-mono text-[10px]"
                  >
                    {p.sublabel}
                  </text>
                )}
              </motion.g>
            )}
          </g>
        );
        return p.href ? (
          <Link key={`pin-${p.label}`} href={p.href} aria-label={`${p.label} project`} className="outline-none">
            {pin}
          </Link>
        ) : (
          <g key={`pin-${p.label}`}>{pin}</g>
        );
      })}
    </svg>
  );
}
