import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "What size inverter do you need? Free calculator";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Free tool",
    title: "What size inverter do you need?",
    subtitle: "Pick your appliances, get a size in seconds",
    photo: "/images/inverters/hybrid-inverter-lithium.jpg",
  });
}
