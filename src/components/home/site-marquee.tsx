import { sites } from "@/content/sites";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {sites.map((s) => (
        <li key={`${s.place}-${s.state}`} className="flex items-baseline gap-3 whitespace-nowrap">
          <span className="text-lg font-medium tracking-tight">
            {s.place}
            <span className="text-muted">, {s.state}</span>
          </span>
          {s.geo && (
            <span className="font-mono text-[11px] text-muted">
              {s.geo.lat.toFixed(3)}°N {s.geo.lng.toFixed(3)}°E
            </span>
          )}
          <span aria-hidden className="ml-7 size-1.5 rotate-45 bg-brand-500" />
        </li>
      ))}
    </ul>
  );
}

/** Endless strip of real site locations. Pauses on hover; static when reduced motion is on. */
export function SiteMarquee() {
  return (
    <section aria-label="Places we have worked" className="border-b border-line py-6">
      <div className="container-page mb-4 flex items-center justify-between gap-4">
        <p className="font-mono text-[11px] tracking-wider text-muted uppercase">Sites on record</p>
        <p className="font-mono text-[11px] text-muted">{sites.length} locations · GPS-stamped</p>
      </div>
      <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div className="animate-marquee flex group-hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
