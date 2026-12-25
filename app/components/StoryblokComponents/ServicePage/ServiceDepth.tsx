import { inline } from "../ProjectPage/CaseText";
import styles from "./ServiceDepth.module.css";

const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

const Mark = ({ ok }: { ok?: boolean }) => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className={ok ? styles.ok : styles.off}>
    {ok ? <path d="M4 10.5l4 4 8-9" /> : <path d="M5 10h10" />}
  </svg>
);

/** Who the service suits and who it doesn't. */
export function ServiceFit({ blok }: { blok: { title: string; heads: [string, string]; yes: string[]; no: string[] } }) {
  return (
    <section>
      <div className="container">
        <h2>{blok.title}</h2>
        <div className={styles.fit}>
          {([[true, blok.heads[0], blok.yes], [false, blok.heads[1], blok.no]] as [boolean, string, string[]][]).map(([ok, head, items]) => (
            <div key={head} className={`${styles.col} ${ok ? styles.yes : ""}`}>
              <h3>{head}</h3>
              <ul className={styles.list}>
              {items.map((x) => (
                <li key={x}>
                  <Mark ok={ok} />
                  <span>{cap(x)}</span>
                </li>
              ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DepthTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            <th scope="row">{r[0]}</th>
            {r.slice(1).map((x, i) => <td key={i} data-label={head[i + 1]}>{cap(x)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** What makes the price go down or up. */
export function ServiceCost({ blok }: { blok: { title: string; head: string[]; rows: string[][] } }) {
  return (
    <section>
      <div className="container">
        <h2>{blok.title}</h2>
        <DepthTable head={blok.head} rows={blok.rows} />
      </div>
    </section>
  );
}

/** A direct answer to a search query: 2–3 sentences, then specifics. */
export function ServiceAnswer({ blok }: { blok: { title: string; text: string[]; head?: string[]; rows?: string[][] } }) {
  return (
    <section>
      <div className="container">
        <h2>{blok.title}</h2>
        {blok.text.map((x) => <p key={x} className={styles.answer}>{inline(x)}</p>)}
        {blok.head && blok.rows && <DepthTable head={blok.head} rows={blok.rows} />}
      </div>
    </section>
  );
}

/** Checklist before the start and one tip from practice. */
export function ServicePrep({ blok }: { blok: { title: string; items: string[]; tipTitle: string; tip: string } }) {
  return (
    <section>
      <div className="container">
        <h2>{blok.title}</h2>
        <ol className={styles.prep}>
          {blok.items.map((x, i) => (
            <li key={x}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {cap(x)}
            </li>
          ))}
        </ol>
        <div className={styles.tip}>
          <h3>{blok.tipTitle}</h3>
          <p>{blok.tip}</p>
        </div>
      </div>
    </section>
  );
}
