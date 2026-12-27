import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { projects } from "@/content/projects";

export function Hero() {
  const featured = projects[0];
  return (
    <section className="container-page pt-3 sm:pt-4">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-ink">
        <Image
          src="/images/projects/kano-solar-aerial.jpg"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1280px) 1250px, 100vw"
          className="-z-10 object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/30 lg:bg-gradient-to-r lg:from-ink/85 lg:via-ink/45 lg:to-transparent"
        />

        <div className="flex min-h-[560px] flex-col justify-between gap-10 p-6 sm:p-10 lg:min-h-[640px] lg:p-14">
          <div className="max-w-2xl pt-6 lg:pt-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur">
              <span aria-hidden className="size-1.5 rounded-full bg-brand-400" />
              Registered contractor · Abuja, Nigeria
            </p>
            <h1 className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Solar, water, security &amp; infrastructure that keeps working.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75">
              Admoltech plans, installs and supports solar street lights, inverter systems,
              solar boreholes, CCTV and road projects across Nigeria.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" arrow>
                Request a quote
              </ButtonLink>
              <ButtonLink href="/projects" variant="outline-light">
                See our projects
              </ButtonLink>
            </div>
          </div>

          {/* Featured project card */}
          <Link
            href={`/projects/${featured.slug}`}
            className="group flex w-full max-w-sm items-center gap-4 self-start rounded-2xl bg-white p-3 shadow-xl shadow-black/20 transition-transform hover:-translate-y-0.5 lg:self-end"
          >
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={featured.cover}
                alt={featured.coverAlt}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium tracking-wide text-brand-600 uppercase">
                Featured project
              </p>
              <p className="mt-1 truncate text-sm font-semibold">{featured.title}</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                <MapPin aria-hidden className="size-3" />
                {featured.location}
              </p>
            </div>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface transition-colors group-hover:bg-brand-500 group-hover:text-white">
              <ArrowUpRight aria-hidden className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
