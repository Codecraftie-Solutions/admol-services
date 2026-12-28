import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { getProjects } from "@/sanity/projects";
import { serviceGalleries } from "@/content/gallery";
import { getPosts } from "@/sanity/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);
  const url = (path: string) => `${site.url}${path}`;

  return [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    { url: url("/about"), changeFrequency: "yearly", priority: 0.7 },
    { url: url("/services"), changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: url(`/services/${s.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: [url(s.image), ...(serviceGalleries[s.slug] ?? []).map((g) => url(g.src))],
    })),
    { url: url("/inverter-calculator"), changeFrequency: "yearly", priority: 0.8 },
    { url: url("/maintenance-plans"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/projects"), changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((p) => ({
      url: url(`/projects/${p.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.7,
      images: [p.cover, ...p.gallery.map((g) => g.src)].map((src) => (src.startsWith("http") ? src : url(src))),
    })),
    { url: url("/blog"), changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((p) => ({ url: url(`/blog/${p.slug}`), lastModified: p.publishedAt, priority: 0.6 })),
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.8 },
  ];
}
