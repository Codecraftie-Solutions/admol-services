import Image from "next/image";
import { ArrowUpRight, Tv } from "lucide-react";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/section-heading";
import { site } from "@/content/site";
import { documentedStates } from "@/content/gallery";

export function AboutStats() {
  return (
    <section className="container-page py-20 lg:py-28">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            One accountable contractor for power, water, security and roads.
          </h2>
        </div>
        <div className="space-y-4 text-base leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
          <p>
            Admoltech Services Ltd. is a registered Abuja-based contractor delivering solar
            street lights, inverter systems, solar-powered boreholes, CCTV installations, road
            construction and general contracting.
          </p>
          <p>
            Every engagement starts with the site and the requirement — not a catalogue —
            so the system we hand over is sized for how it will actually be used.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-brand-600"
          >
            More about Admoltech <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {/* Image tile */}
        <div className="relative col-span-1 aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
          <Image
            src="/images/services/solar-street-light.jpg"
            alt="Solar street light installed by Admoltech"
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/90 p-3 backdrop-blur">
            <p className="text-2xl font-semibold tracking-tight">6</p>
            <p className="text-xs text-muted">Core service lines</p>
          </div>
        </div>

        {/* Brand tile */}
        <div className="col-span-1 flex aspect-[4/5] flex-col justify-between rounded-[var(--radius-card)] bg-brand-500 p-5 text-white">
          <p className="text-xs text-white/80">Project footprint</p>
          <div>
            <p className="text-5xl font-semibold tracking-tight sm:text-6xl">
              {documentedStates.length}
            </p>
            <p className="mt-2 text-sm text-white/85">
              States with GPS-documented field work, from Kano to Akwa Ibom.
            </p>
          </div>
        </div>

        {/* Image tile */}
        <div className="relative col-span-1 aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
          <Image
            src="/images/projects/essien-udim-road-1.jpeg"
            alt="Finished road surface in Essien Udim, Akwa Ibom"
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover object-top"
          />
        </div>

        {/* Light tile */}
        <div className="col-span-1 flex aspect-[4/5] flex-col justify-between rounded-[var(--radius-card)] bg-surface p-5">
          <span className="grid size-10 place-items-center rounded-full bg-white">
            <Tv aria-hidden className="size-5 text-brand-600" />
          </span>
          <div>
            <p className="text-2xl font-semibold tracking-tight">NTA &amp; AIT</p>
            <p className="mt-2 text-sm text-muted">
              Featured on national television. {site.rcNumber}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
