import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/app/components/Blog/Blog.module.css";
import ArticleCard from "@/app/components/Blog/ArticleCard";
import news from "@/app/components/Blog/News.module.css";
import {
  Article,
  BLOG_LOCALES,
  BLOG_T,
  articlePath,
  asLocale,
  blogPath,
  coverUrl,
  formatDate,
  getArticle,
  getArticleById,
  getArticles,
  getCategory,
} from "@/app/lib/blog";
import { PUBLISHER, articleAlternates, blogUrl, crumbs } from "@/app/lib/blog-seo";
import { ldJson } from "@/app/lib/seo";
import { localPrices } from "@/app/lib/uah";
import ToolIcons from "@/app/components/Blog/ToolIcons";
import ShareBar from "@/app/components/Blog/ShareBar";
import ChatbotCalculator from "@/app/components/Blog/ChatbotCalculator";
import SiteCostCalculator from "@/app/components/Blog/SiteCostCalculator";

import CalcBanner from "@/app/components/Blog/CalcBanner";

// Markdown can embed widgets as <div data-widget="name"></div>
const WIDGET = /<div data-widget="([a-z-]+)"><\/div>/;

/** Official NBU USD rate, refreshed daily; null if the API is unavailable. */
async function nbuUsd(): Promise<number | null> {
  try {
    const r = await fetch("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=USD&json", { next: { revalidate: 86400 } });
    const j = await r.json();
    return typeof j?.[0]?.rate === "number" ? j[0].rate : null;
  } catch {
    return null;
  }
}
import PupaIcon from "@/app/components/PupaIcon/PupaIcon";
import { articleTools } from "@/app/lib/blog-tools";

export const dynamicParams = false;
export function generateStaticParams() {
  return BLOG_LOCALES.flatMap((locale) => getArticles(locale).map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({ params }: { params: { locale: string; slug: string } }): Promise<Metadata> {
  const locale = asLocale(params.locale) || "uk";
  const found = getArticle(params.slug, locale);
  if (!found) return {};
  const a = await localPrices(found, locale);
  const t = BLOG_T[locale];
  const path = blogPath(locale, `/blog/${a.slug}`);
  const cover = coverUrl(a.slug, locale);
  return {
    title: a.metaTitle,
    description: a.description,
    keywords: a.keywords,
    alternates: articleAlternates(locale, { uk: articlePath(a.id, "uk"), en: articlePath(a.id, "en") }),
    openGraph: {
      title: a.metaTitle,
      description: a.description,
      type: "article",
      locale: t.ogLocale,
      siteName: "Webrarium",
      url: path,
      publishedTime: a.date,
      modifiedTime: a.updated,
      section: getCategory(a.category, locale)?.name,
      tags: a.keywords,
      images: [{ url: cover, width: 1200, height: 630, alt: a.title }],
    },
    twitter: { card: "summary_large_image", title: a.metaTitle, description: a.description, images: [cover] },
  };
}

export default async function ArticlePage({ params }: { params: { locale: string; slug: string } }) {
  const locale = asLocale(params.locale);
  const found = locale ? getArticle(params.slug, locale) : undefined;
  if (!locale || !found) notFound();
  const a = await localPrices(found, locale);
  const t = BLOG_T[locale];
  const cat = getCategory(a.category, locale)!;
  const service = a.service || cat.service;
  const path = blogPath(locale, `/blog/${a.slug}`);
  const catPath = blogPath(locale, `/blog/category/${cat.slug}`);
  const cover = coverUrl(a.slug, locale);
  // "read also": 4 cards — hand-picked first, then the same category, then the newest
  const more: Article[] = [];
  const add = (x?: Article) => {
    if (x && x.slug !== a.slug && !more.some((m) => m.slug === x.slug) && more.length < 4) more.push(x);
  };
  a.related.forEach((id) => add(getArticleById(id, locale)));
  getArticles(locale).filter((x) => x.category === a.category).forEach(add);
  getArticles(locale).forEach(add);
  const usdRate = /data-widget="(chatbot|site)-calculator"/.test(a.html) ? await nbuUsd() : null;

  const ld: any[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: a.title,
      description: a.description,
      image: [blogUrl(cover)],
      datePublished: a.date,
      dateModified: a.updated,
      inLanguage: locale,
      mainEntityOfPage: blogUrl(path),
      url: blogUrl(path),
      articleSection: cat.name,
      keywords: a.keywords.join(", "),
      author: { "@type": "Organization", name: "Webrarium", url: "https://webrarium.com" },
      publisher: PUBLISHER,
      ...(a.sources.length ? { citation: a.sources.map((s) => s.url) } : {}),
    },
    crumbs([
      { name: t.home, path: locale === "en" ? "/en" : "/" },
      { name: t.blog, path: blogPath(locale, "/blog") },
      { name: cat.name, path: catPath },
      { name: a.title, path },
    ]),
  ];
  if (a.faq.length)
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });

  return (
    <main className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(ld)} />
      <div className={`${styles.wrp} ${styles.layout}`}>
      <article className={styles.article} lang={locale}>
        <div className="breadcrumbs">
          <Link href={blogPath(locale, "/blog")} className="bc_link">{t.blogLower}</Link>
          <span> / </span>
          <Link href={catPath} className="bc_link">{cat.name}</Link>
        </div>
        <header className={styles.article_head}>
          <div className={styles.head_pins}>
            <span className={styles.read_pin}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              {a.readingMinutes} {t.minRead}
            </span>
            <ToolIcons tools={articleTools(a.id, a.tools)} />
          </div>
          <h1>{a.title}</h1>
          <p className={news.dates}>
            {t.published} <time dateTime={a.date}>{formatDate(a.date, locale)}</time>
            {a.updated !== a.date && (
              <>
                {" · "}{t.updated} <time dateTime={a.updated}>{formatDate(a.updated, locale)}</time>
              </>
            )}
          </p>
          <p className={styles.lead}>{a.description}</p>
          <ShareBar slug={a.slug} locale={locale} title={a.title} compact />
        </header>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.cover} src={cover} alt={a.title} width={1200} height={630} />
        {a.headings.length > 2 && (
          <nav className={`${styles.toc} ${styles.toc_inline}`} aria-label={t.toc}>
            <strong>{t.toc}</strong>
            <ol>
              {a.headings.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`}>{h.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {a.html.split(new RegExp(WIDGET.source)).map((part, i) =>
          i % 2 === 0 ? (
            <div key={i} className={styles.body} dangerouslySetInnerHTML={{ __html: part }} />
          ) : part === "chatbot-calculator" ? (
            <ChatbotCalculator key={i} locale={locale} usdRate={usdRate} />
          ) : part === "site-calculator" ? (
            <SiteCostCalculator key={i} locale={locale} usdRate={usdRate} />
          ) : part === "calc-banner" ? (
            <CalcBanner key={i} locale={locale} />
          ) : part === "site-calc-banner" ? (
            <CalcBanner key={i} locale={locale} kind="site" />
          ) : null
        )}
        {a.sources.length > 0 && (
          <section className={news.sources}>
            <h2>{t.sources}</h2>
            <ul>
              {a.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener">{s.name}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <ShareBar slug={a.slug} locale={locale} title={a.title} />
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
        {a.faq.length > 0 && (
          <section className={styles.faq}>
            <h2>{t.faq}</h2>
            {a.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>
        )}
        {more.length > 0 && (
          <section className={styles.related}>
            <h2>{t.related}</h2>
            <div className={styles.grid}>
              {more.map((r) => (
                <ArticleCard key={r.slug} a={r} level={3} />
              ))}
            </div>
          </section>
        )}
      </article>
      <aside className={styles.side}>
        <div className={styles.side_sticky}>
          <div className={styles.banner}>
            <PupaIcon size={56} animated="lively" bigEyes />
            <p className={styles.banner_kicker}>{cat.name}</p>
            <p className={styles.banner_title}>{service.name}</p>
            <p className={styles.banner_text}>{t.sideText}</p>
            <Link href={`${service.path}#contact`} className={styles.banner_btn}>
              {t.sideDiscuss} →
            </Link>
            <a href="https://wa.me/380674614067" target="_blank" rel="noopener" className={styles.banner_link}>
              {t.sideWhatsapp}
            </a>
            <p className={styles.banner_slogan}>{t.slogan}</p>
          </div>
          {a.headings.length > 2 && (
            <nav className={`${styles.toc} ${styles.toc_side}`} aria-label={t.toc}>
              <strong>{t.toc}</strong>
              <ol>
                {a.headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
      </aside>
      </div>
    </main>
  );
}
