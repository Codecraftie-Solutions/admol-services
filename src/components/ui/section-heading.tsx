import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";

/** Survey-style label: monospaced, uppercase, with a small brand marker. */
export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase",
        tone === "dark" ? "text-muted" : "text-white/55",
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5", tone === "dark" ? "bg-brand-500" : "bg-sun-400")} />
      {children}
    </p>
  );
}

/**
 * Section header. `layout="split"` puts supporting copy to the right; `"stack"` keeps it under the title.
 */
export function SectionHeading({
  eyebrow,
  title,
  aside,
  tone = "dark",
  layout = "split",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  tone?: "dark" | "light";
  layout?: "split" | "stack";
  as?: "h1" | "h2";
  className?: string;
}) {
  const asideCls = cn("text-sm leading-relaxed", tone === "dark" ? "text-muted" : "text-white/60");
  return (
    <Reveal
      className={cn(
        layout === "split" ? "grid gap-6 md:grid-cols-12 md:items-end" : "max-w-2xl",
        className,
      )}
    >
      <div className={layout === "split" ? "md:col-span-7" : undefined}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <Tag
          className={cn(
            "mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl",
            tone === "light" && "text-white",
          )}
        >
          {title}
        </Tag>
      </div>
      {aside && (
        <div className={cn(asideCls, layout === "split" ? "md:col-span-4 md:col-start-9" : "mt-4")}>
          {aside}
        </div>
      )}
    </Reveal>
  );
}
