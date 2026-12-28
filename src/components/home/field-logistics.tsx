import Image from "next/image";
import { MapPin } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-heading";
import { GeoTag } from "@/components/ui/geo-tag";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { logistics } from "@/content/home";
import { cn } from "@/lib/cn";

/**
 * Photo story of the hard-to-reach side of the work. Replaces a generic "why choose us" list:
 * it shows the reason instead of claiming it.
 */
export function FieldLogistics() {
  const [lead, ...rest] = logistics;

  return (
    <section className="container-page py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <Eyebrow>Getting there</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Some sites need a canoe.
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
            <p>
              In Fanshanu, Kaduna, boxed light units and steel went across the river by canoe. In Ipetumodu the foundations
              were dug by hand. In Galma, galvanised poles were stacked on site, ready to go up.
            </p>
            <p>
              Moving materials into awkward places is part of the work. We look at access on the
              first site visit so it&apos;s in the plan, not a surprise on installation day.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8">
          <figure className="col-span-2">
            <ImageReveal className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src={lead.src}
                alt={lead.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </ImageReveal>
            <Caption item={lead} />
          </figure>
          {rest.map((item, i) => (
            <figure key={item.src} className={cn(i % 2 === 1 && "sm:translate-y-10")}>
              <ImageReveal delay={0.08 * i} className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  className="object-cover object-top"
                />
              </ImageReveal>
              <Caption item={item} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Caption({ item }: { item: (typeof logistics)[number] }) {
  return (
    <figcaption className="mt-3">
      <p className="text-sm font-medium">{item.caption}</p>
      <p className="mt-1 flex items-center gap-1 text-xs text-muted">
        <MapPin aria-hidden className="size-3" />
        {item.place}
      </p>
      {"geo" in item && item.geo && <GeoTag geo={item.geo} className="mt-1" />}
    </figcaption>
  );
}
