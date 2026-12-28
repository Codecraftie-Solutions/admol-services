import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Registered in Nigeria, based in Utako, working in seven states.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "About",
    title: "Registered in Nigeria, based in Utako, working in seven states.",
    photo: "/images/field/lugbe-estate-header.jpg",
  });
}
