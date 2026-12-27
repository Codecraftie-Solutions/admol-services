import { cn } from "@/lib/cn";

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
        "inline-flex items-center gap-2 text-xs font-medium tracking-wide",
        tone === "dark" ? "text-muted" : "text-white/60",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-brand-500" />
      {children}
    </p>
  );
}

/**
 * Two-column section header: eyebrow + title on the left, optional supporting copy on the right.
 */
export function SectionHeading({
  eyebrow,
  title,
  aside,
  tone = "dark",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-6 md:grid-cols-12 md:items-end",
        className,
      )}
    >
      <div className="md:col-span-7">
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
        <div
          className={cn(
            "text-sm leading-relaxed md:col-span-4 md:col-start-9",
            tone === "dark" ? "text-muted" : "text-white/60",
          )}
        >
          {aside}
        </div>
      )}
    </div>
  );
}
