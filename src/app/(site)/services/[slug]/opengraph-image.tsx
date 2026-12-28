import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { getService, services } from "@/content/services";

export const alt = "Admoltech service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug) ?? services[0];
  return renderOgImage({
    eyebrow: service.category,
    title: service.metaTitle,
    subtitle: service.summary,
    photo: service.image,
  });
}
