import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Tell us where the site is.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Contact",
    title: "Tell us where the site is.",
    subtitle: "+234 906 070 4168",
    photo: "/images/projects/kubwa-billboard.jpeg",
  });
}
