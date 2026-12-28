import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/client";
import { categoryLabel, formatDate, type PostCard as PostCardData } from "@/sanity/posts";
import { cn } from "@/lib/cn";

export function PostCard({
  post,
  sizes,
  featured = false,
}: {
  post: PostCardData;
  sizes: string;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn("group block", featured && "grid gap-8 lg:grid-cols-12 lg:items-center")}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[var(--radius-card)] bg-surface",
          featured ? "aspect-[16/10] lg:col-span-7" : "aspect-[16/10]",
        )}
      >
        <Image
          src={urlFor(post.coverImage).width(featured ? 1600 : 1200).height(featured ? 1000 : 750).url()}
          alt={post.coverImage.alt ?? ""}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className={cn(featured && "lg:col-span-5")}>
        <p className={cn("flex items-center gap-2 text-xs text-muted", !featured && "mt-4")}>
          <span className="font-medium text-brand-600">{categoryLabel(post.category)}</span>
          <span aria-hidden>·</span>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </p>
        <h3
          className={cn(
            "mt-2 font-semibold tracking-tight text-balance group-hover:text-brand-600",
            featured ? "text-3xl sm:text-4xl" : "text-lg",
          )}
        >
          {post.title}
        </h3>
        <p className={cn("mt-2 text-sm text-muted", !featured && "line-clamp-2")}>{post.excerpt}</p>
      </div>
    </Link>
  );
}
