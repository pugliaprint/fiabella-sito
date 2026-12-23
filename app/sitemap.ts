import type { MetadataRoute } from "next";
import { articles } from "@/data/blog";
import { articlePath, BLOG_PATH } from "@/data/blog-paths";
import { SITE_LOCALES, SITE_URL } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...SITE_LOCALES.map((locale) => `/${locale}/`), BLOG_PATH, ...articles.map(({ slug }) => articlePath(slug))]
    .map((path) => ({ url: new URL(path, SITE_URL).href }));
}
