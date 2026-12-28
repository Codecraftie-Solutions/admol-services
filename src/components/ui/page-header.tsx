import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-heading";
import { JsonLd } from "@/components/site/json-ld";
import { Reveal, ImageReveal } from "@/components/motion/reveal";
import { GeoTag, type Geo } from "@/components/ui/geo-tag";
import { site } from "@/content/site";

type Crumb = { label: string; href: string };

/**
 * Inner-page hero: breadcrumbs, eyebrow, H1 and intro, with an optional rounded image panel.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  image,
  imageAlt = "",
  geo,
  transitionName,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
  image?: string;
  imageAlt?: string;
  geo?: Geo;
  /** Shared-element name so a matching card image morphs into this header image. */
  transitionName?: string;
  children?: React.ReactNode;
}) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  const imageCls =
    "relative mt-10 aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-surface sm:aspect-[21/9]";
  const img = image ? (
    <Image
      src={image}
      alt={imageAlt}
      fill
      preload
      fetchPriority="high"
      sizes="(min-width: 1280px) 1250px, 100vw"
      className="object-cover"
    />
  ) : null;
  return (
    <section className="container-page pt-8 pb-12 lg:pt-12 lg:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${site.url}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
          {trail.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight aria-hidden className="size-3" />}
              {i === trail.length - 1 ? (
                <span aria-current="page" className="text-ink">
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className="hover:text-ink">
                  {c.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-3 text-4xl leading-[1.06] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {geo && <GeoTag geo={geo} className="mt-4" />}
        </Reveal>
        {(description || children) && (
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            {description && <p className="text-base leading-relaxed text-muted">{description}</p>}
            {children}
          </Reveal>
        )}
      </div>

      {image && (
        <ViewTransition name={transitionName} share={transitionName ? "morph" : undefined} default="none">
          {transitionName ? (
            // Morph target: no wipe of its own, so it doesn't fight the shared-element transition.
            <div className={imageCls}>{img}</div>
          ) : (
            <ImageReveal radius="1.75rem" delay={0.15} className={imageCls}>
              {img}
            </ImageReveal>
          )}
        </ViewTransition>
      )}
    </section>
  );
}
