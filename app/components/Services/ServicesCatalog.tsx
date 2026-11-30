import Link from "next/link";
import styles from "./ServicesCatalog.module.css";
import { SERVICES_CATALOG, SERVICES_PAGE } from "@/app/content/services-catalog";
import { SERVICE_CARDS } from "@/app/content/service-cards";
import { TOOLS } from "@/app/lib/blog-tools";

export default function ServicesCatalog({ locale }: { locale: string }) {
  const en = locale === "en";
  const L = (p: { uk: string; en: string }) => (en ? p.en : p.uk);
  const pre = en ? "/en" : "";
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1>{L(SERVICES_PAGE.h1)}</h1>
          <p className={styles.lead}>{L(SERVICES_PAGE.lead)}</p>
          <nav className={styles.jump} aria-label={en ? "Directions" : "Напрями"}>
            {SERVICES_CATALOG.map((g) => (
              <a key={g.slug} href={`#${g.slug}`} className={styles.pill}>
                {L(SERVICE_CARDS[g.slug].title)}
              </a>
            ))}
          </nav>
        </div>
      </section>
      <section className={styles.list_section}>
        <div className="container">
          <div className={styles.list}>
            {SERVICES_CATALOG.map((g, n) => {
              const card = SERVICE_CARDS[g.slug];
              const page = `${pre}/services/${g.slug}`;
              return (
                <article key={g.slug} id={g.slug} className={styles.group}>
                  <div className={styles.main}>
                    <span className={styles.num}>{String(n + 1).padStart(2, "0")}</span>
                    <h2 className={styles.title}>
                      <Link href={page}>{L(card.title)}</Link>
                    </h2>
                    <p className={styles.text}>{L(card.text)}</p>
                    <div className={styles.foot}>
                      <span className={styles.tools}>
                        {card.tools.map((k) => TOOLS[k]).filter(Boolean).map((t) => (
                          <span key={t.key} title={t.name} className={styles.tool} style={{ WebkitMaskImage: `url(${t.file})`, maskImage: `url(${t.file})` }} aria-hidden />
                        ))}
                      </span>
                      <Link href={page} className={styles.more}>
                        {en ? "Learn more" : "Детальніше"} →
                      </Link>
                    </div>
                  </div>
                  <ul className={styles.items}>
                    {g.items.map((it) => (
                      <li key={it.name.uk}>
                        <Link href={it.href ? `${pre}${it.href}` : page} className={it.href ? `${styles.item} ${styles.item_page}` : styles.item}>
                          <span>{L(it.name)}</span>
                          <span className={styles.arrow} aria-hidden>→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
