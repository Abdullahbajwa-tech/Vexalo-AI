import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vexalo AI",
    short_name: "Vexalo AI",
    description:
      "Building Autonomous AI Systems for Modern Businesses — 24/7 AI receptionists, scheduling, and vertical AI infrastructure.",
    start_url: "/",
    display: "standalone",
    background_color: "#05070B",
    theme_color: "#05070B",
    icons: [
      {
        src: "/vexalo-logo.jpg",
        sizes: "any",
        type: "image/jpeg",
      },
    ],
  };
}
