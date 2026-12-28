"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, Battery, MessageCircle, Minus, Plus, Sun, Zap } from "lucide-react";
import { appliances, PANEL_WATTS, sizeSystem, type Appliance } from "@/content/appliances";
import { track } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

const START: Record<string, number> = { led: 8, "ceiling-fan": 3, "tv-small": 1, decoder: 1, router: 1, phone: 3, fridge: 1 };
const GROUPS: Appliance["group"][] = ["Lighting & comfort", "Entertainment & work", "Kitchen", "Heavy loads"];

function Stepper({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div className="flex items-center gap-1" role="group" aria-label={`${label} quantity`}>
      <button
        type="button"
        onClick={() => onChange(Math.max(0, value - 1))}
        disabled={value === 0}
        aria-label={`Fewer ${label}`}
        className="grid size-8 place-items-center rounded-full border border-line transition-colors hover:border-ink disabled:opacity-30"
      >
        <Minus aria-hidden className="size-3.5" />
      </button>
      <span className="w-7 text-center font-mono text-sm tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(50, value + 1))}
        aria-label={`More ${label}`}
        className="grid size-8 place-items-center rounded-full border border-line transition-colors hover:border-ink"
      >
        <Plus aria-hidden className="size-3.5" />
      </button>
    </div>
  );
}

function Figure({ icon: Icon, label, value, unit, note }: { icon: typeof Zap; label: string; value: string; unit: string; note: string }) {
  return (
    <div className="rounded-2xl bg-white/5 p-4">
      <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-white/55 uppercase">
        <Icon aria-hidden className="size-3.5 text-sun-400" />
        {label}
      </p>
      <p className="mt-2 text-3xl font-semibold tracking-tight">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="inline-block tabular-nums"
          >
            {value}
          </motion.span>
        </AnimatePresence>
        <span className="ml-1 text-base font-normal text-white/60">{unit}</span>
      </p>
      <p className="mt-1 text-xs text-white/55">{note}</p>
    </div>
  );
}

export function InverterCalculator({ whatsapp }: { whatsapp: string }) {
  const [qty, setQty] = useState<Record<string, number>>(START);
  const [hours, setHours] = useState(6);
  const s = useMemo(() => sizeSystem(qty, hours), [qty, hours]);
  const empty = s.runningWatts === 0;

  const set = (id: string, v: number) => setQty((q) => ({ ...q, [id]: v }));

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
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Inputs */}
      <div className="lg:col-span-7">
        <div className="rounded-[var(--radius-card)] bg-surface p-5 sm:p-6">
          <label htmlFor="hours" className="flex items-baseline justify-between gap-4">
            <span className="text-sm font-medium">Hours of backup you need</span>
            <span className="font-mono text-2xl font-semibold tabular-nums">{hours}h</span>
          </label>
          <input
            id="hours"
            type="range"
            min={1}
            max={24}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="mt-4 w-full accent-brand-500"
          />
          <p className="mt-2 text-xs text-muted">
            Typical: 6–8 hours for evening and night outages, 12+ hours for long outages or overnight work.
          </p>
        </div>

        {GROUPS.map((group) => (
          <fieldset key={group} className="mt-8">
            <legend className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">{group}</legend>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {appliances
                .filter((a) => a.group === group)
                .map((a) => (
                  <li key={a.id} className="flex items-center justify-between gap-4 py-3">
                    <span className="min-w-0">
                      <span className="block text-sm">{a.name}</span>
                      <span className="font-mono text-[11px] text-muted">
                        ~{a.watts} W{a.duty < 1 ? ` · cycles on and off` : ""}
                      </span>
                    </span>
                    <Stepper value={qty[a.id] ?? 0} onChange={(v) => set(a.id, v)} label={a.name} />
                  </li>
                ))}
            </ul>
          </fieldset>
        ))}
      </div>

      {/* Results */}
      <aside className="lg:col-span-5">
        <div className="rounded-[1.75rem] bg-ink p-6 text-white sm:p-8 lg:sticky lg:top-24">
          <p className="font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">Your estimate</p>
          {empty ? (
            <p className="mt-6 text-white/70">Add at least one appliance to see a size.</p>
          ) : (
            <>
              <div className="mt-5 grid gap-3">
                <Figure icon={Zap} label="Inverter" value={String(s.inverterKva)} unit="kVA" note={`For about ${s.runningWatts.toLocaleString()} W running at once`} />
                <Figure icon={Battery} label="Lithium battery" value={String(s.batteryKwh)} unit="kWh" note={`Stores ~${(s.dailyWh / 1000).toFixed(1)} kWh of use per outage`} />
                <Figure icon={Sun} label="Solar panels" value={String(s.panels)} unit={`× ${PANEL_WATTS} W`} note={`About ${s.panelKw.toFixed(1)} kW to recharge it on a typical day`} />
              </div>

              {(s.hasHeavy || s.tooLarge) && (
                <p className="mt-4 flex gap-2 rounded-xl bg-sun-400/10 p-3 text-xs leading-relaxed text-sun-300">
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
                Send this to Admoltech on WhatsApp
              </a>
            </>
          )}
          <p className={cn("text-xs leading-relaxed text-white/50", empty ? "mt-6" : "mt-4")}>
            A planning estimate from typical appliance ratings, not a quote. We confirm real loads, battery
            type and panel space on a site visit before pricing.
          </p>
        </div>
      </aside>
    </div>
  );
}
