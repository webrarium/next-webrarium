import Image from "next/image";
import styles from "./CaseGallery.module.css";

type Shot = { src: string; w: number; h: number; alt: string; caption?: string };
type Photo = { src: string; alt: string };

/** Screens of the delivered site in browser frames, plus a photo strip from the client's catalogue. */
export default function CaseGallery({ blok }: { blok: { title: string; text?: string; screens?: Shot[]; photos?: Photo[] } }) {
  return (
    <section>
      <div className="container">
        <h2>{blok.title}</h2>
        {blok.text && <p className={styles.lead}>{blok.text}</p>}
        {blok.screens?.length ? (
          <div className={styles.screens}>
            {blok.screens.map((s, i) => (
              <figure key={s.src} className={`${styles.screen} ${i === 0 ? styles.screen_main : ""}`}>
                <div className={styles.bar} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <Image src={s.src} width={s.w} height={s.h} alt={s.alt} sizes="(max-width: 800px) 100vw, 50vw" />
                {s.caption && <figcaption>{s.caption}</figcaption>}
              </figure>
            ))}
          </div>
        ) : null}
        {blok.photos?.length ? (
          <ul className={styles.photos}>
            {blok.photos.map((p) => (
              <li key={p.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
