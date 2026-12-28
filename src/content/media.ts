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
  title: "A finished street-light job",
  label: "Solar street lights",
  description: "A short film on a completed Admoltech solar street-light installation.",
  poster: "/videos/solar-street-lights-poster.jpg",
  aspect: "video",
  durationLabel: "1:23",
};

export const broadcastVideos: Video[] = [
  {
    src: "/videos/nta-channel-5-feature.mp4",
    title: "NTA Channel 5 Abuja",
    label: "NTA Channel 5 Abuja",
    description:
      "NTA's segment on our solar street lights, inverter systems, boreholes, CCTV and road work.",
    poster: "/images/field/road-street-lights-night.jpg",
    aspect: "square",
    durationLabel: "1:11",
  },
  {
    src: "/videos/ait-feature.mp4",
    title: "AIT",
    label: "AIT Broadcast",
    description:
      "AIT's national broadcast on the range of work our Abuja team takes on.",
    poster: "/images/field/bridge-street-light-install.jpg",
    aspect: "square",
    durationLabel: "1:18",
  },
];

export const billboard = {
  src: "/images/projects/kubwa-billboard.jpeg",
  alt: "Admoltech Services outdoor billboard in Kubwa, FCT",
  title: "Our billboard in Kubwa",
  label: "Kubwa, Abuja",
  description:
    "On the Kubwa corridor: street lights, inverters, solar boreholes and CCTV, with our Utako office numbers.",
};
