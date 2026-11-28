import Link from "next/link";
import styles from "./Blog.module.css";
import { Article, BLOG_T, blogPath, coverUrl, formatDate, getCategory } from "@/app/lib/blog";

export default function ArticleCard({ a, level = 2 }: { a: Article; level?: 2 | 3 }) {
  const cat = getCategory(a.category, a.locale);
  const H = level === 2 ? "h2" : "h3";
  return (
    <Link href={blogPath(a.locale, `/blog/${a.slug}`)} className={styles.card}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={coverUrl(a.slug, a.locale)} alt={a.title} width={1200} height={630} loading="lazy" />
      <div className={styles.card_body}>
        <div className={styles.meta}>
          <span>{cat?.name}</span>
          <span>{a.readingMinutes} {BLOG_T[a.locale].minRead}</span>
        </div>
        <H>{a.title}</H>
        <p>{a.description}</p>
        <div className={styles.meta}>{formatDate(a.date, a.locale)}</div>
      </div>
    </Link>
  );
}
