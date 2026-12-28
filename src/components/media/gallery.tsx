"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { motion } from "motion/react";
import type { GalleryImage } from "@/content/gallery";
import { cn } from "@/lib/cn";

/**
 * Responsive photo grid with a keyboard-accessible lightbox built on <dialog>.
 */
export function Gallery({
  images,
  columns = 3,
}: {
  images: GalleryImage[];
  columns?: 2 | 3 | 4;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = index === null ? null : images[index];

  return (
    <>
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
        className={cn(
          "grid grid-cols-2 gap-3 sm:gap-4",
          columns === 3 && "lg:grid-cols-3",
          columns === 4 && "md:grid-cols-3 lg:grid-cols-4",
        )}
      >
        {images.map((img, i) => (
          <motion.li
            key={img.src}
            variants={{
              hidden: { opacity: 0, y: 24, scale: 0.97 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Enlarge photo: ${img.alt}`}
              className="group relative block aspect-square w-full overflow-hidden rounded-2xl bg-surface"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={
                  columns === 4
                    ? "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    : "(min-width: 1024px) 33vw, 50vw"
                }
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {(img.location || img.caption) && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-10 text-left text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {img.caption && <span className="block font-medium">{img.caption}</span>}
                  {img.location && (
                    <span className="mt-0.5 flex items-center gap-1 text-white/75">
                      <MapPin aria-hidden className="size-3" />
                      {img.location}
                    </span>
                  )}
                </span>
              )}
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 backdrop:bg-ink/90"
      >
        {current && (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10">
            <div className="relative h-[75dvh] w-full max-w-5xl" onClick={close}>
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="text-center text-sm text-white">
              <p>{current.caption ?? current.alt}</p>
              {current.location && (
                <p className="mt-1 flex items-center justify-center gap-1 text-white/60">
                  <MapPin aria-hidden className="size-3.5" />
                  {current.location}
                </p>
              )}
              <p className="mt-1 text-xs text-white/40 tabular-nums">
                {(index ?? 0) + 1} / {images.length}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X aria-hidden className="size-5" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
                >
                  <ChevronLeft aria-hidden className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
                >
                  <ChevronRight aria-hidden className="size-5" />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
