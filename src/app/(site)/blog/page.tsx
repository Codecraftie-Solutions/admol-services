import type { Metadata } from "next";
import { PenLine } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { PostCard } from "@/components/blog/post-card";
import { ButtonLink } from "@/components/ui/button";
import { getPosts } from "@/sanity/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights from Admoltech on solar street lighting, inverter sizing, solar boreholes, CCTV and infrastructure delivery in Nigeria.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Notes from the field."
        description="Practical guidance on solar, backup power, water, security and infrastructure projects in Nigeria."
        crumbs={[{ label: "Blog", href: "/blog" }]}
      />

      <section className="container-page pb-20 lg:pb-28">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center rounded-[1.75rem] bg-surface px-6 py-20 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-white text-brand-600">
              <PenLine aria-hidden className="size-5" />
            </span>
            <h2 className="mt-6 text-xl font-semibold">First articles coming soon</h2>
            <p className="mt-2 max-w-md text-sm text-muted">
              We’re preparing guides on sizing inverter systems, planning solar street lighting and
              more. In the meantime, see what we’ve delivered.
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
