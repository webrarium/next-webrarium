import Link from "next/link";
import styles from "./Blog.module.css";
import { BLOG_T, Locale, blogPath, getCategories } from "@/app/lib/blog";
import { NEWS_T } from "@/app/lib/news";

/** Blog navigation: the news feed first, then the categories. */
export default function BlogCats({ locale, active }: { locale: Locale; active?: string }) {
  const items = [
    { slug: "news", name: NEWS_T[locale].chip, path: "/blog/news" },
    ...getCategories(locale).map((c) => ({ slug: c.slug, name: c.name, path: `/blog/category/${c.slug}` })),
  ];
  return (
    <nav className={styles.cats} aria-label={BLOG_T[locale].categories}>
      {items.map((x) => (
        <Link
          key={x.slug}
          href={blogPath(locale, x.path)}
          className={`${styles.cat} ${x.slug === active ? styles.cat_active : ""}`}
          aria-current={x.slug === active ? "page" : undefined}
        >
          {x.name}
        </Link>
      ))}
    </nav>
  );
}
