import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/app/components/Blog/Blog.module.css";
import news from "@/app/components/Blog/News.module.css";
import ArticleCard from "@/app/components/Blog/ArticleCard";
import BlogCats from "@/app/components/Blog/BlogCats";
import { BLOG_LOCALES, BLOG_T, asLocale, blogPath, getArticles } from "@/app/lib/blog";
import { PUBLISHER, blogAlternates, blogUrl, crumbs } from "@/app/lib/blog-seo";
import { NEWS_T, getNews, newsDay, newsFeedUrl, newsPath, newsStamp, newsUpdated } from "@/app/lib/news";
import Subscribe from "@/app/components/Blog/Subscribe";
import { showNewsletter } from "@/app/lib/newsletter";
import { ldJson } from "@/app/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return BLOG_LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = asLocale(params.locale) || "uk";
  const t = BLOG_T[locale];
  const { metaTitle: title, metaDescription: description } = NEWS_T[locale];
  return {
    title,
    description,
    alternates: { ...blogAlternates("/blog/news", locale), types: { "application/rss+xml": newsFeedUrl(locale) } },
    openGraph: { title, description, type: "website", locale: t.ogLocale, siteName: "Webrarium", url: blogPath(locale, "/blog/news"), images: t.ogImage },
    twitter: { card: "summary_large_image", title, description, images: t.ogImage },
  };
}

export default async function NewsPage({ params }: { params: { locale: string } }) {
  const locale = asLocale(params.locale);
  if (!locale) notFound();
  const t = BLOG_T[locale];
  const n = NEWS_T[locale];
  const items = await getNews(locale);
  const url = blogUrl(blogPath(locale, "/blog/news"));
  const updated = await newsUpdated();
  const digests = getArticles(locale).filter((a) => a.id.startsWith("novyny-ai-")).slice(0, 2);
  return (
    <main className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson([
          crumbs([
            { name: t.home, path: locale === "en" ? "/en" : "/" },
            { name: t.blog, path: blogPath(locale, "/blog") },
            { name: n.h1, path: blogPath(locale, "/blog/news") },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: n.h1,
            description: n.metaDescription,
            url,
            inLanguage: locale,
            dateModified: updated,
            publisher: PUBLISHER,
            isPartOf: { "@type": "Blog", name: t.blogName, url: blogUrl(blogPath(locale, "/blog")) },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: blogUrl(blogPath(locale, newsPath(x))), name: x.title })),
            },
          },
        ])}
      />
      <div className={styles.wrp}>
        <div className="breadcrumbs">
          <Link href={blogPath(locale, "/blog")} className="bc_link">{t.blogLower}</Link>
          <span> / </span>
          <span className="bc_current">{n.h1}</span>
        </div>
        <div className={styles.head}>
          <h1>{n.h1}</h1>
          <p>{n.lead}</p>
          <p className={news.updated}>
            {n.updated} <time dateTime={updated}>{newsStamp(updated, locale)}</time>
          </p>
          <p className={news.follow}>
            <span>{n.follow}</span>
            <a href="https://www.threads.com/@webrarium" target="_blank" rel="noopener">Threads</a>
            <a href={newsFeedUrl(locale)}>RSS</a>
          </p>
        </div>
        <BlogCats locale={locale} active="news" />
        {showNewsletter() && <Subscribe locale={locale} />}
        <div className={news.feed} lang={locale}>
          {items.map((x) => (
            <article key={x.id} id={x.id} className={news.item}>
              <div className={news.side}>
                <a href={`#${x.id}`} className={news.date}>
                  <time dateTime={x.date}>{newsDay(x.date, locale)}</time>
                </a>
                <span className={news.tag}>{n.tags[x.tag]}</span>
              </div>
              <div>
                <h2>{x.story ? <Link href={blogPath(locale, newsPath(x))}>{x.title}</Link> : x.title}</h2>
                <p>{x.text}</p>
                {x.story && (
                  <p className={news.more}>
                    <Link href={blogPath(locale, newsPath(x))}>{n.more} →</Link>
                  </p>
                )}
                <div className={news.why}>
                  <strong>{n.why}</strong>
                  <p>{x.why}</p>
                </div>
                <p className={news.src}>
                  {x.sources.length > 1 ? n.sources : n.source}{" "}
                  {x.sources.map((s, i) => (
                    <span key={s.url}>
                      {i > 0 && ", "}
                      <a href={s.url} target="_blank" rel="noopener">{s.name}</a>
                    </span>
                  ))}
                  <span className={news.added}>
                    {n.added} <time dateTime={x.added}>{newsStamp(x.added, locale)}</time>
                  </span>
                </p>
                {x.note && <p className={news.note}>{x.note}</p>}
              </div>
            </article>
          ))}
        </div>
        {digests.length > 0 && (
          <section className={styles.related}>
            <h2>{n.digest}</h2>
            <div className={styles.grid}>
              {digests.map((a) => (
                <ArticleCard key={a.slug} a={a} level={3} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
