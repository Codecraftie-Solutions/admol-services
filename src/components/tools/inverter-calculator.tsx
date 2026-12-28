"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, MessageCircle, Minus, Plus, Zap } from "lucide-react";
import { appliances, PANEL_WATTS, sizeSystem, type Appliance } from "@/content/appliances";
import { track } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

type Qty = Record<string, number>;

const PRESETS: { id: string; label: string; note: string; qty: Qty }[] = [
  {
    id: "flat",
    label: "1–2 bed flat",
    note: "Lights · fans · TV · fridge",
    qty: { led: 6, "ceiling-fan": 2, "tv-small": 1, decoder: 1, router: 1, phone: 2, fridge: 1 },
  },
  {
    id: "house",
    label: "3-bed house",
    note: "Adds freezer · laptop",
    qty: { led: 12, "ceiling-fan": 4, "tv-large": 1, "tv-small": 1, decoder: 1, router: 1, phone: 4, laptop: 1, fridge: 1, freezer: 1 },
  },
  {
    id: "office",
    label: "Small office",
    note: "Computers · printer · CCTV",
    qty: { led: 10, "ceiling-fan": 3, laptop: 4, desktop: 2, printer: 1, router: 1, phone: 4, cctv: 1 },
  },
  {
    id: "clinic",
    label: "Clinic or shop",
    note: "Fridge · freezer · cameras",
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
const BAR_COLOURS = ["bg-brand-500", "bg-sky-400", "bg-sun-400", "bg-ink/60", "bg-ink/20"];

/** White row in the style of the maintenance page's service list. */
const rowCls = "flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-left text-sm ring-1 transition-colors";

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="flex items-baseline gap-3 text-lg font-semibold tracking-tight">
        <span className="font-mono text-xs text-brand-600">{n}</span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function ApplianceRow({ a, value, onChange }: { a: Appliance; value: number; onChange: (v: number) => void }) {
  const on = value > 0;
  return (
    <li className={cn(rowCls, on ? "ring-brand-200" : "ring-line")}>
      <span className="min-w-0">
        <span className={cn("block truncate", on && "font-medium")}>{a.name}</span>
        <span className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">~{a.watts} W</span>
      </span>
      <span className="flex shrink-0 items-center" role="group" aria-label={`${a.name} quantity`}>
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={!on}
          aria-label={`Fewer: ${a.name}`}
          className="grid size-7 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink disabled:opacity-25"
        >
          <Minus aria-hidden className="size-3.5" />
        </button>
        <span className={cn("w-6 text-center font-mono tabular-nums", !on && "text-muted")} aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(50, value + 1))}
          aria-label={`More: ${a.name}`}
          className={cn(
            "grid size-7 place-items-center rounded-full transition-colors",
            on ? "bg-brand-500 text-white hover:bg-brand-600" : "ring-1 ring-line hover:ring-ink",
          )}
        >
          <Plus aria-hidden className="size-3.5" />
        </button>
      </span>
    </li>
  );
}

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <li className={cn(rowCls, "ring-line")}>
      <span>{label}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="font-mono text-[13px] font-medium tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </li>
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
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Inputs */}
      <div className="min-w-0 rounded-[1.75rem] bg-surface p-5 sm:p-10 lg:col-span-7">
        <Step n="01" title="Where do you start?">
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {PRESETS.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  aria-pressed={preset === p.id}
                  onClick={() => {
                    setPreset(p.id);
                    setQty(p.qty);
                  }}
                  className={cn(
                    rowCls,
                    "w-full flex-col items-start gap-0.5",
                    preset === p.id ? "font-medium text-brand-700 ring-2 ring-brand-500" : "ring-line hover:ring-ink/30",
                  )}
                >
                  {p.label}
                  <span className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">{p.note}</span>
                </button>
              </li>
            ))}
          </ul>
        </Step>

        <Step n="02" title="When the light goes off, how long until it's back?">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {HOURS.map((o) => (
              <li key={o.h}>
                <button
                  type="button"
                  aria-pressed={hours === o.h}
                  onClick={() => setHours(o.h)}
                  className={cn(
                    rowCls,
                    "w-full flex-col items-start gap-0.5",
                    hours === o.h ? "font-medium text-brand-700 ring-2 ring-brand-500" : "ring-line hover:ring-ink/30",
                  )}
                >
                  {o.label}
                  <span className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">{o.note}</span>
                </button>
              </li>
            ))}
          </ul>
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
        </Step>

        <Step n="03" title="What do you want to keep on?">
          {GROUPS.map((group) => (
            <div key={group} className="mt-6 first:mt-0">
              <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">{group}</p>
              <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {appliances
                  .filter((a) => a.group === group)
                  .map((a) => (
                    <ApplianceRow key={a.id} a={a} value={qty[a.id] ?? 0} onChange={(v) => set(a.id, v)} />
                  ))}
              </ul>
            </div>
          ))}
        </Step>
      </div>

      {/* Result */}
      <aside className="min-w-0 rounded-[1.75rem] bg-surface p-5 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
        <span className="grid size-12 place-items-center rounded-full bg-white text-brand-600">
          <Zap aria-hidden className="size-5" />
        </span>

        {empty ? (
          <>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight">Your sizing</h2>
            <p className="mt-2 text-muted">Pick a starting point or add an appliance.</p>
          </>
        ) : (
          <>
            <p className="mt-5 text-sm text-muted">You&apos;re looking at about</p>
            <p className="mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">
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
              <span className="ml-2 text-xl font-normal text-muted">kVA inverter</span>
            </p>

            <ul className="mt-6 space-y-2">
              <Figure label="Lithium battery" value={`${s.batteryKwh} kWh`} />
              <Figure label="Solar panels" value={`${s.panels} × ${PANEL_WATTS} W`} />
              <Figure label="Running load" value={`${s.runningWatts.toLocaleString()} W`} />
              <Figure label={`Energy over ${hours} hrs`} value={`${(s.dailyWh / 1000).toFixed(1)} kWh`} />
            </ul>

            <div className="mt-6">
              <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Where the energy goes</p>
              <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-white ring-1 ring-line">
                {shares.map((r, i) => (
                  <motion.span
                    key={r.name}
                    className={cn("h-full", BAR_COLOURS[i])}
                    animate={{ width: `${r.pct}%` }}
                    transition={{ duration: 0.35 }}
                  />
                ))}
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                {shares.map((r, i) => (
                  <li key={r.name} className="flex items-center gap-2 text-xs text-muted">
                    <span aria-hidden className={cn("size-2 shrink-0 rounded-full", BAR_COLOURS[i])} />
                    <span className="truncate">{r.name}</span>
                    <span className="ml-auto font-mono tabular-nums">{Math.round(r.pct)}%</span>
                  </li>
                ))}
              </ul>
            </div>

            {(s.hasHeavy || s.tooLarge) && (
              <p className="mt-6 flex gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900 ring-1 ring-amber-200">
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
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-5 text-sm font-medium text-white transition-colors hover:bg-brand-600"
            >
              <MessageCircle aria-hidden className="size-4" />
              Send this to us on WhatsApp
            </a>
          </>
        )}

        <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-muted">
          An estimate from typical appliance ratings, not a quote. On a site visit we measure real loads, check panel
          space and agree the battery type before we price anything.
        </p>
      </aside>
    </div>
  );
}
