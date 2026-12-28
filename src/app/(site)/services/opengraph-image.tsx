import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Solar street lights, inverters, boreholes, CCTV and roads.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Services",
    title: "Solar street lights, inverters, boreholes, CCTV and roads.",
    photo: "/images/services/solar-street-light.jpg",
  });
}
