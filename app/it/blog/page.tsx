import type { Metadata } from "next";
import { assets } from "@/data/assets";
import { articles } from "@/data/blog";
import { articlePath, BLOG_PATH } from "@/data/blog-paths";
import styles from "./blog.module.css";

const title = "Blog Fiabella";
const description = "Guide per genitori di bambini dai 3 ai 7 anni, dalla paura del buio alla routine della buonanotte.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: BLOG_PATH },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "Fiabella",
    title,
    description,
    url: BLOG_PATH,
    images: [assets.brand.openGraph],
  },
};

export default function BlogPage() {
  return (
    <main className={styles.reading}>
      <h1>{title}</h1>
      <ul className={styles.articleList}>
        {articles.map((article) => (
          <li key={article.slug}>
            <h2><a href={articlePath(article.slug)}>{article.title}</a></h2>
            <p>{article.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
