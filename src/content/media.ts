export type Video = {
  src: string;
  title: string;
  label: string;
  description: string;
  /** Poster image. Broadcast clips use a related site photo since their first frames are unusable. */
  poster: string;
  aspect: "square" | "video";
  durationLabel: string;
};

export const showcaseVideo: Video = {
  src: "/videos/solar-street-lights.mp4",
  title: "See our work in action",
  label: "Featured solar street-light project",
  description:
    "A completed Admoltech solar street-light installation — dependable lighting for safer roads and public spaces.",
  poster: "/videos/solar-street-lights-poster.jpg",
  aspect: "video",
  durationLabel: "1:23",
};

export const broadcastVideos: Video[] = [
  {
    src: "/videos/nta-channel-5-feature.mp4",
    title: "NTA Channel 5 Feature",
    label: "NTA Channel 5 Abuja",
    description:
      "Television showcase of Admoltech solar street lights, inverter systems, boreholes, CCTV and road infrastructure delivery.",
    poster: "/images/field/road-street-lights-night.jpg",
    aspect: "square",
    durationLabel: "1:11",
  },
  {
    src: "/videos/ait-feature.mp4",
    title: "AIT Media Spotlight",
    label: "AIT Broadcast",
    description:
      "National broadcast spotlight highlighting our multidisciplinary engineering and contracting capabilities from Abuja.",
    poster: "/images/field/bridge-street-light-install.jpg",
    aspect: "square",
    durationLabel: "1:18",
  },
];

export const billboard = {
  src: "/images/projects/kubwa-billboard.jpeg",
  alt: "Admoltech Services outdoor billboard in Kubwa, FCT",
  title: "Kubwa Outdoor Billboard",
  label: "Kubwa, Abuja",
  description:
    "Visible along the Kubwa corridor in the FCT — showcasing our core solar, water and CCTV solutions and Utako office details.",
};
