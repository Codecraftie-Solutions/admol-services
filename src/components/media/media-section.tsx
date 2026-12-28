import Image from "next/image";
import { MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { VideoCard } from "@/components/media/video-card";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { billboard, broadcastVideos, showcaseVideo } from "@/content/media";

/** Showcase video, broadcast features and outdoor presence. */
export function MediaSection({ showcase = true }: { showcase?: boolean }) {
  return (
    <section className="bg-ink py-20 text-white lg:py-28">
      <div className="container-page">
        <SectionHeading
          tone="light"
          eyebrow="On TV and on the road"
          title="NTA and AIT have both covered our work"
          aside="Press play on either broadcast clip. Our billboard stands on the Kubwa corridor in the FCT."
        />

        {showcase && (
          <Reveal y={40} className="mt-12">
            <VideoCard video={showcaseVideo} tone="dark" sizes="(min-width: 1280px) 1250px, 100vw" />
          </Reveal>
        )}

        <RevealGroup as="div" className="mt-12 grid gap-8 md:grid-cols-3">
          {broadcastVideos.map((v) => (
            <RevealItem as="div" key={v.src}>
              <VideoCard video={v} tone="dark" sizes="(min-width: 768px) 33vw, 100vw" />
            </RevealItem>
          ))}
          <RevealItem as="figure">
            <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
              <Image
                src={billboard.src}
                alt={billboard.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover object-top"
              />
              <span className="absolute top-4 left-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
                <MapPin aria-hidden className="size-3" />
                {billboard.label}
              </span>
            </div>
            <figcaption className="mt-4">
              <p className="text-base font-semibold">{billboard.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/60">{billboard.description}</p>
            </figcaption>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
