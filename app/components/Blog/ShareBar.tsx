"use client";
import { useEffect, useState } from "react";
import styles from "./Blog.module.css";

const T = {
  uk: { share: "Поширити", copy: "Копіювати посилання", copied: "Посилання скопійовано", views: "переглядів", igHint: "Посилання скопійовано — вставте його в Instagram" },
  en: { share: "Share", copy: "Copy link", copied: "Link copied", views: "views", igHint: "Link copied — paste it in Instagram" },
};

function Icon({ name }: { name: string }) {
  return <span className={styles.share_icon} style={{ WebkitMaskImage: `url(/logos/tools/${name}.svg)`, maskImage: `url(/logos/tools/${name}.svg)` }} aria-hidden />;
}

export default function ShareBar({ slug, locale, title }: { slug: string; locale: "uk" | "en"; title: string }) {
  const t = T[locale];
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [views, setViews] = useState<number | null>(null);
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.origin + window.location.pathname);
    const key = `viewed:${locale}:${slug}`;
    let seen = false;
    try {
      seen = sessionStorage.getItem(key) === "1";
    } catch {}
    fetch(`/api/views/${slug}?locale=${locale}`, { method: seen ? "GET" : "POST" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.views === "number") {
          setViews(d.views);
          try {
            sessionStorage.setItem(key, "1");
          } catch {}
        }
      })
      .catch(() => {});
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
    <div className={styles.share}>
      <div className={styles.share_row}>
        <button type="button" className={styles.share_toggle} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span className={styles.share_dots} aria-hidden>
            <i />
            <i />
            <i />
          </span>
          {t.share}
        </button>
        {open && (
          <div className={styles.share_list}>
            <button type="button" className={styles.share_btn} onClick={instagram} aria-label="Instagram" title="Instagram">
              <Icon name="instagram" />
            </button>
            <a className={styles.share_btn} href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">
              <Icon name="facebook" />
            </a>
            <a className={styles.share_btn} href={`https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener" aria-label="Telegram" title="Telegram">
              <Icon name="telegram" />
            </a>
          </div>
        )}
        <button type="button" className={styles.share_btn} onClick={() => copy()} aria-label={t.copy} title={t.copy}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
            <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
          </svg>
        </button>
        {views !== null && (
          <span className={styles.views} title={`${views} ${t.views}`}>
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
