import Link from "next/link";
import { ArrowUpRight, Zap } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

/** Prompt for the inverter calculator: a useful first step that leads to a WhatsApp enquiry. */
export function CalculatorPromo() {
  return (
    <section className="container-page py-12">
      <Reveal>
        <Link
          href="/inverter-calculator"
          className="group flex flex-col gap-6 rounded-[1.75rem] bg-brand-50 p-6 ring-1 ring-brand-100 transition-colors hover:bg-brand-100/60 sm:flex-row sm:items-center sm:p-8"
        >
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-500 text-white">
            <Zap aria-hidden className="size-6" />
          </span>
          <span className="flex-1">
            <span className="block font-mono text-[11px] tracking-[0.14em] text-brand-700 uppercase">Free tool</span>
            <span className="mt-1 block text-2xl font-semibold tracking-tight">What size inverter do you need?</span>
            <span className="mt-1 block text-sm text-muted">
              Pick your appliances and backup hours. Get an inverter, battery and solar size in seconds.
            </span>
          </span>
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-ink px-5 py-3 text-sm font-medium text-white sm:self-center">
            Try the calculator
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
      </Reveal>
    </section>
  );
}
