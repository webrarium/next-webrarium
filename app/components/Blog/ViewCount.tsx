"use client";
import { useEffect, useState } from "react";
import styles from "./Blog.module.css";
import { loadViews } from "./views";

export function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/** Inline "👁 123" for the article meta line. Renders nothing until the count is known. */
export default function ViewCount({ slug, locale }: { slug: string; locale: "uk" | "en" }) {
  const [views, setViews] = useState<number | null>(null);
  useEffect(() => {
    loadViews(slug, locale).then(setViews);
  }, [slug, locale]);
  if (views === null) return null;
  const label = locale === "en" ? "views" : "переглядів";
  return (
    <span className={styles.meta_views} title={`${views} ${label}`}>
      <EyeIcon />
      {views.toLocaleString(locale === "en" ? "en-US" : "uk-UA")}
      <span className={styles.sr}>{label}</span>
    </span>
  );
}
