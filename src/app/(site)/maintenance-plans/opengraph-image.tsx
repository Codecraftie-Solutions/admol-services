import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Maintenance plans: keep it working after we leave";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Maintenance plans",
    title: "Keep it working after we leave.",
    subtitle: "Inverters · boreholes · street lights · CCTV",
    photo: "/images/inverters/inverter-bank.jpg",
  });
}
