import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/app/components/Blog/Blog.module.css";
import ArticleCard from "@/app/components/Blog/ArticleCard";
import { BLOG_LOCALES, BLOG_T, asLocale, blogPath, getArticles, getCategories, getCategory } from "@/app/lib/blog";
import { blogAlternates, blogUrl, crumbs } from "@/app/lib/blog-seo";
import { ldJson } from "@/app/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return BLOG_LOCALES.flatMap((locale) => getCategories(locale).map((c) => ({ locale, category: c.slug })));
}

export function generateMetadata({ params }: { params: { locale: string; category: string } }): Metadata {
  const locale = asLocale(params.locale) || "uk";
  const t = BLOG_T[locale];
  const c = getCategory(params.category, locale);
  if (!c) return {};
  const title = `${c.name} — ${t.categorySuffix}`;
  return {
    title,
    description: c.metaDescription,
    alternates: blogAlternates(`/blog/category/${c.slug}`, locale),
    openGraph: { title, description: c.metaDescription, type: "website", locale: t.ogLocale, siteName: "Webrarium", images: t.ogImage },
    twitter: { card: "summary_large_image", title, description: c.metaDescription, images: t.ogImage },
  };
}

export default function CategoryPage({ params }: { params: { locale: string; category: string } }) {
  const locale = asLocale(params.locale);
  const c = locale ? getCategory(params.category, locale) : undefined;
  if (!locale || !c) notFound();
  const t = BLOG_T[locale];
  const articles = getArticles(locale).filter((a) => a.category === c.slug);
  return (
    <main className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson([
          crumbs([
            { name: t.home, path: locale === "en" ? "/en" : "/" },
            { name: t.blog, path: blogPath(locale, "/blog") },
            { name: c.name, path: blogPath(locale, `/blog/category/${c.slug}`) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: c.name,
            description: c.metaDescription,
            url: blogUrl(blogPath(locale, `/blog/category/${c.slug}`)),
            inLanguage: locale,
            isPartOf: { "@type": "Blog", name: t.blogName, url: blogUrl(blogPath(locale, "/blog")) },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: articles.map((a, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: blogUrl(blogPath(locale, `/blog/${a.slug}`)),
                name: a.title,
              })),
            },
          },
        ])}
      />
      <div className={styles.wrp}>
        <div className="breadcrumbs">
          <Link href={blogPath(locale, "/blog")} className="bc_link">{t.blogLower}</Link>
          <span> / </span>
          <span className="bc_current">{c.name}</span>
        </div>
        <div className={styles.head}>
          <h1>{c.name}</h1>
          <p>
            {c.description} {t.service} <Link href={c.service.path} style={{ color: "#8fbf87" }}>{c.service.name}</Link>.
          </p>
        </div>
        <nav className={styles.cats} aria-label={t.categories}>
          {getCategories(locale).map((x) => (
            <Link key={x.slug} href={blogPath(locale, `/blog/category/${x.slug}`)} className={`${styles.cat} ${x.slug === c.slug ? styles.cat_active : ""}`}>
              {x.name}
            </Link>
          ))}
        </nav>
        {articles.length ? (
          <div className={styles.grid}>
            {articles.map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        ) : (
          <p>{t.soon}</p>
        )}
      </div>
    </main>
  );
}
