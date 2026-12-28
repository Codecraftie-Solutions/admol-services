import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PenLine } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { PostCard } from "@/components/blog/post-card";
import { ButtonLink } from "@/components/ui/button";
import { getPosts } from "@/sanity/posts";

export const metadata: Metadata = pageMetadata({
  title: "Blog: Solar, Water & Infrastructure Guides",
  description: "Guides from Admoltech on sizing inverters, planning solar street lighting, solar boreholes, CCTV and road works in Nigeria.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="What we've learned on site."
        description="Guides on sizing inverters, planning street lighting, boreholes and more, written by the people who install them."
        crumbs={[{ label: "Blog", href: "/blog" }]}
      />

      <section className="container-page pb-20 lg:pb-28">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center rounded-[1.75rem] bg-surface px-6 py-20 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-white text-brand-600">
              <PenLine aria-hidden className="size-5" />
            </span>
            <h2 className="mt-6 text-xl font-semibold">Nothing published yet</h2>
            <p className="mt-2 max-w-md text-sm text-muted">
              The first articles are being written. Until then, the project pages show how we
              work, photo by photo.
            </p>
            <div className="mt-8">
              <ButtonLink href="/projects" arrow>
                View our projects
              </ButtonLink>
            </div>
          </div>
        ) : (
          <>
            <PostCard post={featured} sizes="(min-width: 1280px) 1250px, 100vw" featured />
            {rest.length > 0 && (
              <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((post) => (
                  <li key={post._id}>
                    <PostCard post={post} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </>
  );
}
