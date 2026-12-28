import "server-only";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const root = process.cwd();
const fontDir = join(root, "node_modules/geist/dist/fonts");

async function dataUrl(publicPath: string) {
  if (/^https?:\/\//.test(publicPath)) {
    // CMS image on the Sanity CDN: request a JPEG (the renderer can't decode WebP/AVIF).
    const u = new URL(publicPath);
    u.searchParams.delete("auto");
    u.searchParams.set("fm", "jpg");
    u.searchParams.set("w", "960");
    const res = await fetch(u);
    const buf = Buffer.from(await res.arrayBuffer());
    return `data:image/jpeg;base64,${buf.toString("base64")}`;
  }
  const buf = await readFile(join(root, "public", publicPath));
  const ext = extname(publicPath).slice(1).toLowerCase();
  const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
  return `data:${mime};base64,${buf.toString("base64")}`;
}

const INK = "#0b0f17";
const SUN = "#fce000";

/**
 * Branded 1200×630 share card: dark panel with the ATC mark, title and accent line,
 * a site photo on the right, and optional GPS coordinates.
 */
export async function renderOgImage({
  eyebrow,
  title,
  subtitle,
  photo,
  coords,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  photo: string;
  coords?: string;
}) {
  const [semibold, mono, mark, image] = await Promise.all([
    readFile(join(fontDir, "geist-sans/Geist-SemiBold.ttf")),
    readFile(join(fontDir, "geist-mono/GeistMono-Medium.ttf")),
    dataUrl("/brand/mark.png"),
    dataUrl(photo),
  ]);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: INK, fontFamily: "Geist" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 720, padding: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img */}
            <img src={mark} width={66} height={55} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "white", fontSize: 24 }}>Admoltech Services Ltd.</span>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, fontFamily: "GeistMono" }}>
                {site.rcNumber} · Utako, Abuja
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                color: "rgba(255,255,255,0.6)",
                fontFamily: "GeistMono",
                fontSize: 18,
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              <span style={{ width: 12, height: 12, background: SUN }} />
              {eyebrow}
            </span>
            <span
              style={{
                marginTop: 20,
                color: "white",
                fontSize: title.length > 48 ? 52 : 62,
                lineHeight: 1.05,
                letterSpacing: -1.5,
              }}
            >
              {title}
            </span>
            <span style={{ marginTop: 22, width: 140, height: 8, borderRadius: 8, background: SUN }} />
            {subtitle && (
              <span style={{ marginTop: 22, color: "rgba(255,255,255,0.7)", fontSize: 24, lineHeight: 1.35 }}>
                {subtitle}
              </span>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ color: "#3fbf6f", fontSize: 22 }}>admolservices.com</span>
            {coords && (
              <span style={{ color: SUN, fontFamily: "GeistMono", fontSize: 18 }}>GPS {coords}</span>
            )}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img */}
        <img src={image} width={480} height={630} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
        { name: "GeistMono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
