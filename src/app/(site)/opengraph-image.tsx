import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "We install solar, water and road infrastructure across Nigeria.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Solar, water & road works",
    title: "We install solar, water and road infrastructure across Nigeria.",
    subtitle: "Every project GPS-stamped on site",
    photo: "/images/projects/kano-solar-aerial.jpg",
  });
}
