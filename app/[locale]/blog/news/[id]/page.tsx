import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/app/components/Blog/Blog.module.css";
import news from "@/app/components/Blog/News.module.css";
import { BLOG_LOCALES, BLOG_T, asLocale, blogPath, getCategory } from "@/app/lib/blog";
import { PUBLISHER, blogAlternates, blogUrl, crumbs } from "@/app/lib/blog-seo";
import { NEWS_T, getNews, getStory, newsDay, newsPath, newsStamp, storyHtml } from "@/app/lib/news";
import Subscribe from "@/app/components/Blog/Subscribe";
import { showNewsletter } from "@/app/lib/newsletter";
import { ldJson } from "@/app/lib/seo";

type Props = { params: { locale: string; id: string } };

// Stories published after a deploy are rendered on their first request
export const dynamicParams = true;
export async function generateStaticParams() {
  const stories = (await getNews("uk")).filter((n) => n.story);
  return BLOG_LOCALES.flatMap((locale) => stories.map((n) => ({ locale, id: n.id })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale(params.locale);
  const x = locale && (await getStory(params.id, locale));
  if (!locale || !x) return {};
  const title = `${x.title} | Webrarium`;
  const description = x.description || x.text.slice(0, 155);
  const path = `/blog/news/${x.id}`;
  const cover = `/api/news-cover/${locale}/${x.id}`;
  return {
    title,
    description,
    alternates: blogAlternates(path, locale),
    openGraph: {
      title: x.title,
      description,
      type: "article",
      locale: BLOG_T[locale].ogLocale,
      siteName: "Webrarium",
      url: blogPath(locale, path),
      publishedTime: x.added,
      images: [{ url: cover, width: 1200, height: 630, alt: x.title }],
    },
    twitter: { card: "summary_large_image", title: x.title, description, images: [cover] },
  };
}

export default async function StoryPage({ params }: Props) {
  const locale = asLocale(params.locale);
  const x = locale && (await getStory(params.id, locale));
  if (!locale || !x) notFound();
  const t = BLOG_T[locale];
  const n = NEWS_T[locale];
  const path = blogPath(locale, `/blog/news/${x.id}`);
  const service = getCategory("ai", locale)!.service;
  const more = (await getNews(locale)).filter((m) => m.id !== x.id).slice(0, 4);
  return (
    <main className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson([
          {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: x.title,
            description: x.description || x.text,
            image: [blogUrl(`/api/news-cover/${locale}/${x.id}`)],
            datePublished: x.added,
            dateModified: x.added,
            inLanguage: locale,
            mainEntityOfPage: blogUrl(path),
            articleSection: n.tags[x.tag],
            isBasedOn: x.sources.map((s) => s.url),
            author: { "@type": "Organization", name: "Webrarium", url: "https://webrarium.com" },
            publisher: PUBLISHER,
          },
          crumbs([
            { name: t.home, path: locale === "en" ? "/en" : "/" },
            { name: t.blog, path: blogPath(locale, "/blog") },
            { name: n.h1, path: blogPath(locale, "/blog/news") },
            { name: x.title, path },
          ]),
        ])}
      />
      <article className={`${styles.wrp} ${styles.article}`} lang={locale}>
        <div className="breadcrumbs">
          <Link href={blogPath(locale, "/blog")} className="bc_link">{t.blogLower}</Link>
          <span> / </span>
          <Link href={blogPath(locale, "/blog/news")} className="bc_link">{n.h1}</Link>
        </div>
        <header className={styles.article_head}>
          <h1>{x.title}</h1>
          <p className={news.dates}>
            <time dateTime={x.date}>{newsDay(x.date, locale)}</time>
            {" · "}
            {n.added} <time dateTime={x.added}>{newsStamp(x.added, locale)}</time>
          </p>
          <p className={news.based}>
            {n.lead_source}{" "}
            {x.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ", "}
                <a href={s.url} target="_blank" rel="noopener">{s.name}</a>
              </span>
            ))}
          </p>
          <p className={styles.lead}>{x.text}</p>
        </header>
        <div className={styles.body} dangerouslySetInnerHTML={{ __html: storyHtml(x.story!) }} />
        <div className={news.why}>
          <strong>{n.why}</strong>
          <p>{x.why}</p>
        </div>
        {x.note && <p className={news.dates}>{x.note}</p>}
        <aside className={styles.cta}>
          <div className={styles.cta_text}>
            <p className={styles.cta_title}>{t.ctaTitle}</p>
            <p>{t.cta}</p>
          </div>
          <div className={styles.cta_actions}>
            <Link href={`${service.path}#contact`} className={styles.cta_btn}>{t.sideDiscuss} →</Link>
            <Link href={service.path} className={styles.cta_more}>{t.service} {service.name}</Link>
          </div>
        </aside>
        {showNewsletter() && <Subscribe locale={locale} />}
        <section className={news.strip}>
          <div className={news.strip_head}>
            <h2>{n.latest}</h2>
            <Link href={blogPath(locale, "/blog/news")}>{n.all} →</Link>
          </div>
          <ul>
            {more.map((m) => (
              <li key={m.id}>
                <Link href={blogPath(locale, newsPath(m))}>
                  <time dateTime={m.date}>{newsDay(m.date, locale)}</time>
                  <span>{m.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
