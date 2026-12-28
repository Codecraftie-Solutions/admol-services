"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Video } from "@/content/media";
import { cn } from "@/lib/cn";

/**
 * Click-to-play video. Shows a poster until pressed, so no video bytes load
 * until a visitor asks for them.
 */
export function VideoCard({
  video,
  className,
  tone = "light",
  sizes = "(min-width: 1024px) 33vw, 100vw",
}: {
  video: Video;
  className?: string;
  tone?: "light" | "dark";
  sizes?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={className}>
      <div
        className={cn(
          "relative overflow-hidden rounded-[var(--radius-card)] bg-ink",
          video.aspect === "square" ? "aspect-square" : "aspect-video",
        )}
      >
        {playing ? (
          <video
            src={video.src}
            controls
            autoPlay
            playsInline
            className="absolute inset-0 size-full bg-black object-contain"
          >
            <track kind="captions" />
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.title} (${video.durationLabel})`}
            className="group absolute inset-0 size-full"
          >
            <Image
              src={video.poster}
              alt=""
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
            <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
              {video.label}
            </span>
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-16 place-items-center rounded-full bg-brand-500 text-white shadow-xl shadow-black/30 transition-transform group-hover:scale-110">
                <Play aria-hidden className="ml-1 size-6 fill-current" />
              </span>
            </span>
            <span className="absolute right-4 bottom-4 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white tabular-nums">
              {video.durationLabel}
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <p className={cn("text-base font-semibold", tone === "dark" && "text-white")}>
          {video.title}
        </p>
        <p className={cn("mt-1 text-sm leading-relaxed", tone === "dark" ? "text-white/60" : "text-muted")}>
          {video.description}
        </p>
      </figcaption>
    </figure>
  );
}
