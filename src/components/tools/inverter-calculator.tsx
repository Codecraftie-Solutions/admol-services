"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, MessageCircle, Minus, Plus } from "lucide-react";
import { appliances, PANEL_WATTS, sizeSystem, type Appliance } from "@/content/appliances";
import { track } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

type Qty = Record<string, number>;

const PRESETS: { id: string; label: string; note: string; qty: Qty }[] = [
  {
    id: "flat",
    label: "1–2 bed flat",
    note: "Lights, fans, TV, fridge",
    qty: { led: 6, "ceiling-fan": 2, "tv-small": 1, decoder: 1, router: 1, phone: 2, fridge: 1 },
  },
  {
    id: "house",
    label: "3-bed house",
    note: "Plus freezer, laptop, second TV",
    qty: { led: 12, "ceiling-fan": 4, "tv-large": 1, "tv-small": 1, decoder: 1, router: 1, phone: 4, laptop: 1, fridge: 1, freezer: 1 },
  },
  {
    id: "office",
    label: "Small office",
    note: "Computers, printer, CCTV",
    qty: { led: 10, "ceiling-fan": 3, laptop: 4, desktop: 2, printer: 1, router: 1, phone: 4, cctv: 1 },
  },
  {
    id: "clinic",
    label: "Clinic or shop",
    note: "Fridge, freezer, till, cameras",
    qty: { led: 10, "ceiling-fan": 3, fridge: 1, freezer: 1, desktop: 1, router: 1, phone: 2, cctv: 1 },
  },
];

const HOURS = [
  { h: 4, label: "Evening", note: "4 hrs" },
  { h: 8, label: "Overnight", note: "8 hrs" },
  { h: 12, label: "Long outage", note: "12 hrs" },
  { h: 24, label: "All day", note: "24 hrs" },
];

const GROUPS: Appliance["group"][] = ["Lighting & comfort", "Entertainment & work", "Kitchen", "Heavy loads"];
const BAR_COLOURS = ["bg-brand-400", "bg-sky-400", "bg-sun-400", "bg-white/70", "bg-white/30"];

function referencePhoto(kva: number) {
  if (kva >= 7.5) return { src: "/images/inverters/inverter-bank.jpg", caption: "A multi-inverter power room we fitted" };
  if (kva >= 2.5) return { src: "/images/inverters/inverter-battery-install.jpg", caption: "An inverter and battery bank we installed" };
  return { src: "/images/inverters/hybrid-inverter-lithium.jpg", caption: "A hybrid inverter and lithium battery we installed" };
}

function Tile({ a, value, onChange }: { a: Appliance; value: number; onChange: (v: number) => void }) {
  const on = value > 0;
  return (
    <li
      className={cn(
        "flex items-center justify-between gap-3 rounded-2xl px-4 py-3 ring-1 transition-colors",
        on ? "bg-brand-50 ring-brand-200" : "bg-white ring-line",
      )}
    >
      <span className="min-w-0">
        <span className={cn("block truncate text-sm", on && "font-medium")}>{a.name}</span>
        <span className="font-mono text-[10px] text-muted">~{a.watts} W</span>
      </span>
      <span className="flex shrink-0 items-center" role="group" aria-label={`${a.name} quantity`}>
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={!on}
          aria-label={`Fewer: ${a.name}`}
          className="grid size-7 place-items-center rounded-full text-muted transition-colors hover:bg-white hover:text-ink disabled:opacity-25"
        >
          <Minus aria-hidden className="size-3.5" />
        </button>
        <span className={cn("w-6 text-center font-mono text-sm tabular-nums", !on && "text-muted")} aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(50, value + 1))}
          aria-label={`More: ${a.name}`}
          className={cn(
            "grid size-7 place-items-center rounded-full transition-colors",
            on ? "bg-brand-500 text-white hover:bg-brand-600" : "text-ink ring-1 ring-line hover:ring-ink",
          )}
        >
          <Plus aria-hidden className="size-3.5" />
        </button>
      </span>
    </li>
  );
}

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline gap-2 font-mono text-[13px]">
      <span className="text-white/60">{label}</span>
      <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-white/20" />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className={cn("tabular-nums", strong ? "text-white" : "text-white/90")}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function InverterCalculator({ whatsapp }: { whatsapp: string }) {
  const [preset, setPreset] = useState<string | null>("flat");
  const [qty, setQty] = useState<Qty>(PRESETS[0].qty);
  const [hours, setHours] = useState(8);
  const s = useMemo(() => sizeSystem(qty, hours), [qty, hours]);
  const empty = s.runningWatts === 0;

  const set = (id: string, v: number) => {
    setPreset(null);
    setQty((q) => ({ ...q, [id]: v }));
  };

  // Which appliances use the energy over an outage.
  const shares = useMemo(() => {
    const rows = appliances
      .filter((a) => (qty[a.id] ?? 0) > 0)
      .map((a) => ({ name: a.name, wh: a.watts * qty[a.id] * a.duty * hours }))
      .sort((x, y) => y.wh - x.wh);
    const top = rows.slice(0, 4);
    const rest = rows.slice(4).reduce((sum, r) => sum + r.wh, 0);
    const all = rest > 0 ? [...top, { name: "Everything else", wh: rest }] : top;
    const total = all.reduce((sum, r) => sum + r.wh, 0) || 1;
    return all.map((r) => ({ ...r, pct: (r.wh / total) * 100 }));
  }, [qty, hours]);

  const photo = referencePhoto(s.inverterKva);
  const summary = appliances
    .filter((a) => (qty[a.id] ?? 0) > 0)
    .map((a) => `${qty[a.id]} × ${a.name}`)
    .join(", ");
  const message = `Hello Admoltech, I used the inverter calculator on your website.
Appliances: ${summary}.
Backup needed: ${hours} hours.
Estimate: about ${s.inverterKva} kVA inverter, ${s.batteryKwh} kWh lithium battery, ${s.panels} × ${PANEL_WATTS}W solar panels.
Location: ___
Please advise and send a quote.`;

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {/* Step 1 */}
        <section aria-labelledby="calc-start">
          <h2 id="calc-start" className="flex items-baseline gap-3 text-lg font-semibold">
            <span className="font-mono text-xs text-brand-600">01</span> Where do you start?
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={preset === p.id}
                onClick={() => {
                  setPreset(p.id);
                  setQty(p.qty);
                }}
                className={cn(
                  "rounded-2xl p-3 text-left ring-1 transition-colors",
                  preset === p.id ? "bg-ink text-white ring-ink" : "bg-white ring-line hover:ring-ink/40",
                )}
              >
                <span className="block text-sm font-medium">{p.label}</span>
                <span className={cn("mt-0.5 block text-[11px]", preset === p.id ? "text-white/60" : "text-muted")}>
                  {p.note}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Step 2 */}
        <section aria-labelledby="calc-hours" className="mt-10">
          <h2 id="calc-hours" className="flex items-baseline gap-3 text-lg font-semibold">
            <span className="font-mono text-xs text-brand-600">02</span> When the light goes off, how long until it&apos;s back?
          </h2>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {HOURS.map((o) => (
              <button
                key={o.h}
                type="button"
                aria-pressed={hours === o.h}
                onClick={() => setHours(o.h)}
                className={cn(
                  "rounded-2xl px-2 py-3 text-center ring-1 transition-colors",
                  hours === o.h ? "bg-brand-500 text-white ring-brand-500" : "bg-white ring-line hover:ring-ink/40",
                )}
              >
                <span className="block text-sm font-medium">{o.label}</span>
                <span className={cn("block font-mono text-[11px]", hours === o.h ? "text-white/75" : "text-muted")}>{o.note}</span>
              </button>
            ))}
          </div>
          <label className="mt-4 flex items-center gap-4">
            <span className="sr-only">Exact hours of backup</span>
            <input
              type="range"
              min={1}
              max={24}
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="w-full accent-brand-500"
            />
            <span className="w-14 text-right font-mono text-sm tabular-nums">{hours} hrs</span>
          </label>
        </section>

        {/* Step 3 */}
        <section aria-labelledby="calc-items" className="mt-10">
          <h2 id="calc-items" className="flex items-baseline gap-3 text-lg font-semibold">
            <span className="font-mono text-xs text-brand-600">03</span> What do you want to keep on?
          </h2>
          {GROUPS.map((group) => (
            <div key={group} className="mt-6">
              <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">{group}</p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {appliances
                  .filter((a) => a.group === group)
                  .map((a) => (
                    <Tile key={a.id} a={a} value={qty[a.id] ?? 0} onChange={(v) => set(a.id, v)} />
                  ))}
              </ul>
            </div>
          ))}
        </section>
      </div>

      {/* Sizing note */}
      <aside className="lg:col-span-5">
        <div className="overflow-hidden rounded-[1.75rem] bg-ink text-white lg:sticky lg:top-24">
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-white/60 uppercase">
                <span aria-hidden className="size-1.5 bg-sun-400" />
                Sizing note
              </p>
              <p className="font-mono text-[11px] text-white/40">Estimate · not a quote</p>
            </div>

            {empty ? (
              <p className="py-10 text-white/70">Pick a starting point or add an appliance.</p>
            ) : (
              <>
                <p className="mt-6 text-sm text-white/60">You&apos;re looking at about</p>
                <p className="mt-1 text-5xl font-semibold tracking-tight">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={s.inverterKva}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.22 }}
                      className="inline-block tabular-nums"
                    >
                      {s.inverterKva}
                    </motion.span>
                  </AnimatePresence>
                  <span className="ml-2 text-2xl font-normal text-white/70">kVA inverter</span>
                </p>

                <div className="mt-6 space-y-2.5">
                  <Row label="Lithium battery" value={`${s.batteryKwh} kWh`} strong />
                  <Row label="Solar panels" value={`${s.panels} × ${PANEL_WATTS} W`} strong />
                  <Row label="Running load" value={`${s.runningWatts.toLocaleString()} W`} />
                  <Row label={`Energy over ${hours} hrs`} value={`${(s.dailyWh / 1000).toFixed(1)} kWh`} />
                </div>

                <div className="mt-7">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-white/50 uppercase">Where the energy goes</p>
                  <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-white/10">
                    {shares.map((r, i) => (
                      <motion.span
                        key={r.name}
                        layout
                        className={cn("h-full", BAR_COLOURS[i])}
                        animate={{ width: `${r.pct}%` }}
                        transition={{ duration: 0.35 }}
                      />
                    ))}
                  </div>
                  <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                    {shares.map((r, i) => (
                      <li key={r.name} className="flex items-center gap-2 text-xs text-white/70">
                        <span aria-hidden className={cn("size-2 shrink-0 rounded-full", BAR_COLOURS[i])} />
                        <span className="truncate">{r.name}</span>
                        <span className="ml-auto font-mono tabular-nums text-white/50">{Math.round(r.pct)}%</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {(s.hasHeavy || s.tooLarge) && (
                  <p className="mt-6 flex gap-2 rounded-xl bg-sun-400/10 p-3 text-xs leading-relaxed text-sun-300">
                    <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" />
                    {s.tooLarge
                      ? "This is a large system. We'd normally split the load or plan a commercial setup after a site visit."
                      : "Pumps, ACs, irons and microwaves make systems much bigger. Many clients keep them on grid or generator only."}
                  </p>
                )}

                <a
                  href={whatsappLink(whatsapp, message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("calculator_sent", { kva: s.inverterKva, kwh: s.batteryKwh, hours })}
                  className="mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-brand-500 text-sm font-medium text-white transition-colors hover:bg-brand-600"
                >
                  <MessageCircle aria-hidden className="size-4" />
                  Send this note to Admoltech
                </a>
                <p className="mt-3 text-center text-[11px] text-white/45">
                  Opens WhatsApp with your list filled in. Add your location and send.
                </p>
              </>
            )}
          </div>

          {!empty && (
            <figure className="relative border-t border-white/10">
              <div className="relative aspect-[21/9]">
                <Image src={photo.src} alt={photo.caption} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-xs text-white/80">
                <span className="font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">From our installs · </span>
                {photo.caption}
              </figcaption>
            </figure>
          )}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Sized from typical appliance ratings. On a site visit we measure real loads, check panel space and
          agree the battery type before we price anything.
        </p>
      </aside>
    </div>
  );
}
