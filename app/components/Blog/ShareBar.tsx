"use client";
import { useEffect, useState } from "react";
import styles from "./Blog.module.css";
import { loadViews } from "./views";

const T = {
  uk: { share: "поширити", copy: "Копіювати посилання", copied: "Посилання скопійовано", views: "переглядів", igHint: "Посилання скопійовано — вставте його в Instagram" },
  en: { share: "share", copy: "Copy link", copied: "Link copied", views: "views", igHint: "Link copied — paste it in Instagram" },
};

function Icon({ name }: { name: string }) {
  return <span className={styles.share_icon} style={{ WebkitMaskImage: `url(/logos/tools/${name}.svg)`, maskImage: `url(/logos/tools/${name}.svg)` }} aria-hidden />;
}

export default function ShareBar({ slug, locale, title, compact = false }: { slug: string; locale: "uk" | "en"; title: string; compact?: boolean }) {
  const t = T[locale];
  const [note, setNote] = useState("");
  const [views, setViews] = useState<number | null>(null);
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.origin + window.location.pathname);
    loadViews(slug, locale).then(setViews);
  }, [slug, locale]);

  const flash = (msg: string) => {
    setNote(msg);
    setTimeout(() => setNote(""), 2500);
  };
  const copy = async (msg = t.copied) => {
    try {
      await navigator.clipboard.writeText(url);
      flash(msg);
    } catch {}
  };
  const instagram = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        return;
      }
    }
    copy(t.igHint);
  };
  const enc = encodeURIComponent;

  return (
    <div className={compact ? styles.share_compact : styles.share}>
      <div className={styles.share_row}>
        <span className={styles.share_label}>{t.share}:</span>
        <button type="button" className={styles.share_btn} onClick={instagram} aria-label="Instagram" title="Instagram">
          <Icon name="instagram" />
        </button>
        <a className={styles.share_btn} href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">
          <Icon name="facebook" />
        </a>
        <a className={styles.share_btn} href={`https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener" aria-label="Telegram" title="Telegram">
          <Icon name="telegram" />
        </a>
        <a className={styles.share_btn} href={`https://www.threads.net/intent/post?text=${enc(title + " " + url)}`} target="_blank" rel="noopener" aria-label="Threads" title="Threads">
          <Icon name="threads" />
        </a>
        <a className={styles.share_btn} href={`https://x.com/intent/post?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener" aria-label="X" title="X">
          <Icon name="x" />
        </a>
        <button type="button" className={styles.share_btn} onClick={() => copy()} aria-label={t.copy} title={t.copy}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
            <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
          </svg>
        </button>
        {compact && views !== null && (
          <span className={compact ? styles.views_inline : styles.views} title={`${views} ${t.views}`}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {views.toLocaleString(locale === "en" ? "en-US" : "uk-UA")}
            <span className={styles.sr}>{t.views}</span>
          </span>
        )}
      </div>
      <p className={styles.share_note} role="status" aria-live="polite">{note}</p>
    </div>
  );
}
