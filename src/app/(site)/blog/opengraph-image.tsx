import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "What we've learned on site.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Blog",
    title: "What we've learned on site.",
    photo: "/images/field/road-street-lights-night.jpg",
  });
}
