import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { PostCard } from "@/components/blog/post-card";
import { getPosts } from "@/sanity/posts";

/** Latest blog posts. Renders nothing until at least one post is published. */
export async function Insights() {
  const posts = await getPosts(3);
  if (posts.length === 0) return null;

  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Insights" title="Latest from the field" className="flex-1" />
          <ButtonLink href="/blog" size="sm" arrow>
            View all posts
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
