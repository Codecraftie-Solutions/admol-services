import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { getSitesAndStates } from "@/sanity/projects";
import { services } from "@/content/services";

export async function AboutStats() {
  const { sites, states: documentedStates } = await getSitesAndStates();
  return (
    <section className="container-page py-20 lg:py-28">
      <div className="grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            An Abuja contractor that goes where the job is.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-4 text-base leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
          <p>
            Admoltech Services Ltd. installs solar street lights, inverter systems and solar
            boreholes, sets up CCTV and builds roads. The office is in Utako. The crews have worked
            from Tudun Wada in Kano down to Essien Udim in Akwa Ibom.
          </p>
          <p>
            We size every system after seeing the site. A street light on an Abuja estate road and
            one in a riverside village in Kaduna need different poles, batteries and foundations.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-brand-600"
          >
            About the company <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </Reveal>
      </div>

      <RevealGroup className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <RevealItem className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
          <Image
            src="/images/field/osogbo-street-lights-night-2.jpg"
            alt="Solar street lights at night in Osogbo"
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/90 p-3 backdrop-blur">
            <p className="text-2xl font-semibold tracking-tight">
              <CountUp value={sites.length} />
            </p>
            <p className="text-xs text-muted">Sites with GPS-stamped photos</p>
          </div>
        </RevealItem>

        <RevealItem className="flex aspect-[4/5] flex-col justify-between rounded-[var(--radius-card)] bg-brand-500 p-5 text-white">
          <p className="font-mono text-[11px] tracking-[0.14em] text-white/75 uppercase">States</p>
          <div>
            <p className="text-6xl font-semibold tracking-tight sm:text-7xl">
              <CountUp value={documentedStates.length} />
            </p>
            <p className="mt-2 text-sm text-white/85">{documentedStates.join(", ")}.</p>
          </div>
        </RevealItem>

        <RevealItem className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
          <Image
            src="/images/projects/essien-udim-road-1.jpeg"
            alt="Finished asphalt road in Essien Udim, Akwa Ibom"
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/90 p-3 backdrop-blur">
            <p className="text-2xl font-semibold tracking-tight">
              <CountUp value={services.length} />
            </p>
            <p className="text-xs text-muted">Trades under one company</p>
          </div>
        </RevealItem>

        <RevealItem className="flex aspect-[4/5] flex-col justify-between rounded-[var(--radius-card)] bg-surface p-5">
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">On air</p>
          <div>
            <p className="text-2xl font-semibold tracking-tight">NTA Channel 5 and AIT</p>
            <p className="mt-2 text-sm text-muted">Both have featured our work on television.</p>
          </div>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
