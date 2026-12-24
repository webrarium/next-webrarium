import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/app/components/Blog/Blog.module.css";
import ArticleCard from "@/app/components/Blog/ArticleCard";
import BlogCats from "@/app/components/Blog/BlogCats";
import news from "@/app/components/Blog/News.module.css";
import { NEWS_T, getNews, newsDay } from "@/app/lib/news";
import { BLOG_LOCALES, BLOG_T, asLocale, blogPath, getArticles } from "@/app/lib/blog";
import { blogAlternates, blogUrl, crumbs } from "@/app/lib/blog-seo";
import { ldJson } from "@/app/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return BLOG_LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = asLocale(params.locale) || "uk";
  const t = BLOG_T[locale];
  return {
    title: t.indexTitle,
    description: t.indexDesc,
    alternates: blogAlternates("/blog", locale),
    openGraph: { title: t.indexTitle, description: t.indexDesc, type: "website", locale: t.ogLocale, siteName: "Webrarium", images: t.ogImage },
    twitter: { card: "summary_large_image", title: t.indexTitle, description: t.indexDesc, images: t.ogImage },
  };
}

export default async function BlogIndex({ params }: { params: { locale: string } }) {
  const locale = asLocale(params.locale);
  if (!locale) notFound();
  const t = BLOG_T[locale];
  const n = NEWS_T[locale];
  const latest = (await getNews(locale)).slice(0, 3);
  const articles = getArticles(locale);
  return (
    <main className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson([
          crumbs([
            { name: t.home, path: locale === "en" ? "/en" : "/" },
            { name: t.blog, path: blogPath(locale, "/blog") },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: t.blogName,
            url: blogUrl(blogPath(locale, "/blog")),
            inLanguage: locale,
            blogPost: articles.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: blogUrl(blogPath(locale, `/blog/${a.slug}`)) })),
          },
        ])}
      />
      <div className={styles.wrp}>
        <div className="breadcrumbs">
          <Link href={locale === "en" ? "/en" : "/"} className="bc_link">{t.homeLower}</Link>
          <span> / </span>
          <span className="bc_current">{t.blogLower}</span>
        </div>
        <div className={styles.head}>
          <h1>{t.blog}</h1>
          <p>{t.indexDesc}</p>
        </div>
        <BlogCats locale={locale} />
        <section className={news.strip}>
          <div className={news.strip_head}>
            <h2>{n.latest}</h2>
            <Link href={blogPath(locale, "/blog/news")}>{n.all} →</Link>
          </div>
          <ul>
            {latest.map((x) => (
              <li key={x.id}>
                <Link href={`${blogPath(locale, "/blog/news")}#${x.id}`}>
                  <time dateTime={x.date}>{newsDay(x.date, locale)}</time>
                  <span>{x.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <div className={styles.grid}>
          {articles.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      </div>
    </main>
  );
}
