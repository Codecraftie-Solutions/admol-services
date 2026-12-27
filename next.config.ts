import type { NextConfig } from "next";

/** Old static-site URLs → new clean URLs (permanent, so search rankings carry over). */
const legacyRedirects: Record<string, string> = {
  "/index.html": "/",
  "/about.html": "/about",
  "/services.html": "/services",
  "/contact.html": "/contact",
  "/portfolio.html": "/projects",
  "/blog.html": "/blog",
  "/single-blog.html": "/blog",
  "/solar-street-light-installation-abuja.html": "/services/solar-street-light-installation-abuja",
  "/inverter-installation-abuja.html": "/services/inverter-installation-abuja",
  "/solar-powered-boreholes-abuja.html": "/services/solar-powered-boreholes-abuja",
  "/cctv-installation-abuja.html": "/services/cctv-installation-abuja",
  "/road-construction-abuja.html": "/services/road-construction-abuja",
  "/general-contracting-abuja.html": "/services/general-contracting-abuja",
  "/portfolio-single.html": "/projects/solar-pv-tudun-wada-kano",
  "/road-project-essien-udim.html": "/projects/road-construction-essien-udim",
  "/electrical-project-ife.html": "/projects/electrical-installation-ife",
  "/borehole-project-dushekoro.html": "/projects/solar-borehole-dushekoro",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    qualities: [75],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  async redirects() {
    return Object.entries(legacyRedirects).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
