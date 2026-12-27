import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/client";
import { categoryLabel, formatDate, type PostCard as PostCardData } from "@/sanity/posts";

export function PostCard({ post, sizes }: { post: PostCardData; sizes: string }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-surface">
        <Image
          src={urlFor(post.coverImage).width(1200).height(750).url()}
          alt={post.coverImage.alt ?? ""}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-muted">
        <span className="font-medium text-brand-600">{categoryLabel(post.category)}</span>
        <span aria-hidden>·</span>
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      </p>
      <h3 className="mt-2 text-lg font-semibold tracking-tight text-balance group-hover:text-brand-600">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
    </Link>
  );
}
