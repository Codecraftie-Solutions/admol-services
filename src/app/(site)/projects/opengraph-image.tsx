import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Work we can show you, with the coordinates to prove it.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Projects",
    title: "Work we can show you, with the coordinates to prove it.",
    subtitle: "Kano · Osun · FCT · Akwa Ibom",
    photo: "/images/field/osogbo-cover.jpg",
  });
}
