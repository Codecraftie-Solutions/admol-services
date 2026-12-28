import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "sun" | "dark" | "outline" | "outline-light" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-brand-500 text-white hover:bg-brand-600",
  sun: "bg-sun-400 text-ink hover:bg-sun-300",
  dark: "bg-ink text-white hover:bg-ink-soft",
  outline: "border border-line text-ink hover:border-ink",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white/10",
  ghost: "text-ink hover:text-brand-600",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  arrow?: boolean;
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  external,
}: Props) {
  const cls = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors",
    size === "md" ? "h-11 px-5 text-sm" : "h-9 px-4 text-[13px]",
    variants[variant],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
