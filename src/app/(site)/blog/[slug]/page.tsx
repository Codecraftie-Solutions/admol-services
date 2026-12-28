import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { urlFor } from "@/sanity/client";
import { categoryLabel, formatDate, getPost, getPostSlugs } from "@/sanity/posts";
import { JsonLd } from "@/components/site/json-ld";
import { CtaPanel } from "@/components/site/cta-panel";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

/** Placeholder keeps the build valid before any post exists (Cache Components needs ≥1 param). */
const PLACEHOLDER = "__no-posts__";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = slug === PLACEHOLDER ? null : await getPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  const image = urlFor(post.coverImage).width(1200).height(630).url();
  const base = pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${slug}`, type: "article" });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      images: [{ url: image, width: 1200, height: 630, alt: post.coverImage.alt }],
    },
  };
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="mt-12 text-2xl font-semibold tracking-tight">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 text-xl font-semibold">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-4 border-brand-500 pl-5 text-lg text-ink">{children}</blockquote>
    ),
    normal: ({ children }) => <p className="mt-5">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-6">{children}</ul>,
    number: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-6">{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => {
      const href: string = value?.href ?? "#";
      const external = href.startsWith("http");
      return (
        <a
          href={href}
          className="font-medium text-brand-600 underline underline-offset-2"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) =>
      value?.asset ? (
        <figure className="my-10">
          <Image
            src={urlFor(value).width(1600).url()}
            alt={value.alt ?? ""}
            width={1600}
            height={1000}
            sizes="(min-width: 768px) 720px, 100vw"
            className="h-auto w-full rounded-[var(--radius-card)]"
          />
          {value.caption && <figcaption className="mt-3 text-center text-sm text-muted">{value.caption}</figcaption>}
        </figure>
      ) : null,
  },
};

async function Article({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const post = slug === PLACEHOLDER ? null : await getPost(slug);
  if (!post) notFound();

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          image: urlFor(post.coverImage).width(1200).url(),
          author: { "@type": "Organization", name: post.author ?? site.name },
          publisher: { "@type": "Organization", "@id": `${site.url}/#business`, name: site.name },
          mainEntityOfPage: `${site.url}/blog/${slug}`,
        }}
      />
      <header className="container-page max-w-3xl pt-10 lg:pt-14">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> All articles
        </Link>
        <p className="mt-8 flex items-center gap-2 text-xs text-muted">
          <span className="font-medium text-brand-600">{categoryLabel(post.category)}</span>
          <span aria-hidden>·</span>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </p>
        <h1 className="mt-3 text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{post.excerpt}</p>
        <p className="mt-6 text-sm">By {post.author ?? "Admoltech Team"}</p>
      </header>

      <div className="container-page mt-10 max-w-5xl">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-surface">
          <Image
            src={urlFor(post.coverImage).width(2000).height(1125).url()}
            alt={post.coverImage.alt ?? ""}
            fill
            preload
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="container-page max-w-3xl py-12 text-base leading-[1.8] text-ink-soft lg:py-16 lg:text-lg">
        <PortableText value={post.body} components={components} />
      </div>
    </article>
  );
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <>
      <Suspense fallback={<div className="container-page max-w-3xl py-24 text-muted">Loading article…</div>}>
        <Article params={params} />
      </Suspense>
      <CtaPanel
        title="Want this done on your site?"
        body="The people who wrote this article also do the installs. Send us the location and a few photos."
      />
    </>
  );
}
