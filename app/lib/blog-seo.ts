import { BASEURL } from "@/app/lib/constances";
import { ORG_ID } from "@/app/lib/seo";
import type { Locale } from "@/app/lib/blog";

/**
 * Canonical + hreflang for a blog page. `path` is the unprefixed path (/blog/x);
 * `has` says which language versions exist. Ukrainian is x-default.
 */
export function blogAlternates(path: string, locale: Locale = "uk", has: { uk: boolean; en: boolean } = { uk: true, en: true }) {
  const languages: Record<string, string> = {};
  if (has.uk) languages.uk = path;
  if (has.en) languages.en = `/en${path}`;
  languages["x-default"] = has.uk ? path : `/en${path}`;
  return { canonical: locale === "en" ? `/en${path}` : path, languages };
}

/** Canonical + hreflang for an article whose URL differs by language. Paths are full (/blog/x, /en/blog/y). */
export function articleAlternates(locale: Locale, paths: { uk: string | null; en: string | null }) {
  const languages: Record<string, string> = {};
  if (paths.uk) languages.uk = paths.uk;
  if (paths.en) languages.en = paths.en;
  languages["x-default"] = (paths.uk || paths.en)!;
  return { canonical: (locale === "en" ? paths.en : paths.uk)!, languages };
}

export function blogUrl(path: string) {
  return `${BASEURL}${path}`;
}

export function crumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: blogUrl(it.path) })),
  };
}

export const PUBLISHER = { "@id": ORG_ID };
