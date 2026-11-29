"use client";
// One request per page view, shared by every counter on the page (header meta + share bar).
const cache = new Map<string, Promise<number | null>>();

export function loadViews(slug: string, locale: string): Promise<number | null> {
  const id = `${locale}:${slug}`;
  if (!cache.has(id)) {
    const key = `viewed:${id}`;
    let seen = false;
    try {
      seen = sessionStorage.getItem(key) === "1";
    } catch {}
    cache.set(
      id,
      fetch(`/api/views/${slug}?locale=${locale}`, { method: seen ? "GET" : "POST" })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d && typeof d.views === "number") {
            try {
              sessionStorage.setItem(key, "1");
            } catch {}
            return d.views as number;
          }
          return null;
        })
        .catch(() => null)
    );
  }
  return cache.get(id)!;
}
