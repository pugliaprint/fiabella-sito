import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { assets } from "@/data/assets";
import { articles } from "@/data/blog";
import { articlePath, BLOG_PATH } from "@/data/blog-paths";
import { IT_HOME_PATH } from "@/data/site";
import styles from "../blog.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, metaTitle, description } = await getArticle(params);
  const url = articlePath(slug);
  return {
    title: metaTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "it_IT",
      siteName: "Fiabella",
      title: metaTitle,
      description,
      url,
      images: [assets.brand.openGraph],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle(params);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <main className={styles.reading}>
      <nav className={styles.breadcrumb} aria-label="Percorso">
        <a href={BLOG_PATH}>Blog Fiabella</a>
      </nav>
      <article>
        <h1>{article.title}</h1>
        {article.body}
        <section aria-labelledby="faq">
          <h2 id="faq">Domande frequenti</h2>
          {article.faq.map(({ question, answer }) => (
            <div key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </section>
        <aside className={styles.cta}>
          <p>{article.cta}</p>
          <a href={`${IT_HOME_PATH}#scarica`}>Scopri Fiabella</a>
        </aside>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
      }} />
    </main>
  );
}
