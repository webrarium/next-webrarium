import styles from "./ProjectPage.module.css";

export function siteUrlOf(link: any): string | null {
  const url = link?.url || link?.cached_url;
  return typeof url === "string" && /^https?:\/\//.test(url) ? url : null;
}

export function hostOf(url?: string | null) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/** The one "open the live site" button used across a case: hero, realization, implementation. */
export default function SiteButton({ link, className = "" }: { link: any; className?: string }) {
  const url = siteUrlOf(link);
  const host = hostOf(url);
  if (!url || !host) return null;
  return (
    <a href={url} target="_blank" rel="noopener" className={`${styles.site_btn} ${className}`} aria-label={host}>
      <span className={styles.site_dot} aria-hidden="true" />
      {host}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
