import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/services";

export function ServiceCard({
  service,
  index,
  sizes,
}: {
  service: Service;
  index?: number;
  sizes: string;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-line transition-shadow hover:shadow-lg hover:shadow-ink/5"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-4 text-xs text-muted">
          <span className="font-medium text-brand-600">{service.category}</span>
          {index !== undefined && <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>}
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.summary}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium group-hover:text-brand-600">
          Learn more <ArrowUpRight aria-hidden className="size-4" />
        </span>
      </div>
    </Link>
  );
}
