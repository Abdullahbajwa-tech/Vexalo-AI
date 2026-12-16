import type { MetadataRoute } from "next";

const SITE_URL = "https://vexalo-ai.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_URL}/muhammed-abdullah-bajwa.jpg`,
        `${SITE_URL}/vexalo-logo.jpg`,
      ],
    },
  ];
}
