import { cn } from "@/lib/cn";
import { ScrambleText } from "@/components/motion/scramble-text";

export type Geo = { lat: number; lng: number; date?: string };

function fmt(n: number, pos: string, neg: string) {
  return `${Math.abs(n).toFixed(4)}° ${n >= 0 ? pos : neg}`;
}

export function formatGeoDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Coordinates and date from the crew's GPS-camera stamp, linking to the spot on Google Maps.
 * Rendered as text, not a link, when used inside another link.
 */
export function GeoTag({
  geo,
  tone = "dark",
  link = true,
  className,
}: {
  geo: Geo;
  tone?: "dark" | "light";
  link?: boolean;
  className?: string;
}) {
  const coords = `${fmt(geo.lat, "N", "S")}, ${fmt(geo.lng, "E", "W")}`;
  const content = (
    <>
      <svg aria-hidden viewBox="0 0 16 16" className={cn("size-3 shrink-0", tone === "dark" ? "text-sky-600" : "text-sky-400")}>
        <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="8" cy="8" r="2" fill="currentColor" />
        <path d="M8 0v3M8 13v3M0 8h3M13 8h3" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <ScrambleText text={coords} />
      {geo.date && (
        <>
          <span aria-hidden className="opacity-40">
            /
          </span>
          <span>{formatGeoDate(geo.date)}</span>
        </>
      )}
    </>
  );
  const cls = cn(
    "inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[11px] tracking-tight",
    tone === "dark" ? "text-muted" : "text-white/70",
    className,
  );

  if (!link) return <span className={cls}>{content}</span>;
  return (
    <a
      href={`https://www.google.com/maps?q=${geo.lat},${geo.lng}`}
      target="_blank"
      rel="noopener noreferrer"
      title="Open this location in Google Maps"
      className={cn(cls, "underline-offset-2 hover:underline", tone === "dark" ? "hover:text-ink" : "hover:text-white")}
    >
      {content}
    </a>
  );
}
