import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{
    url: "https://fiabella.app/it",
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
  }];
}
