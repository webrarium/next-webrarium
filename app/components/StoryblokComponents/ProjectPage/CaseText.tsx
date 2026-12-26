import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import styles from "./CaseText.module.css";

export type CaseTextPart = { h?: string; p?: string[]; ol?: string[]; ul?: string[]; table?: { head: string[]; rows: string[][] }; cards?: { h: string; text: string }[] };

/** **bold** and [links](/path) inside a plain string */
export function inline(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((x, i) => {
    const link = x.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return link[2].startsWith("/") ? (
        <Link key={i} href={link[2]}>{link[1]}</Link>
      ) : (
        <a key={i} href={link[2]} target="_blank" rel="noopener">{link[1]}</a>
      );
    if (x.startsWith("**")) return <strong key={i}>{x.slice(2, -2)}</strong>;
    return <Fragment key={i}>{x}</Fragment>;
  });
}

/** Long-form section of a case study kept in code: headings, paragraphs, lists and tables. */
export default function CaseText({ blok }: { blok: { title: string; parts: CaseTextPart[] } }) {
  return (
    <section>
      <div className="container">
        <h2>{blok.title}</h2>
        <div className={styles.text}>
          {blok.parts.map((s, i) => (
            <Fragment key={i}>
              {s.h && <h3>{s.h}</h3>}
              {s.p?.map((x, k) => <p key={k}>{inline(x)}</p>)}
              {s.ol && <ol>{s.ol.map((x, k) => <li key={k}>{inline(x)}</li>)}</ol>}
              {s.ul && <ul>{s.ul.map((x, k) => <li key={k}>{inline(x)}</li>)}</ul>}
              {s.cards && (
                <div className={styles.cards}>
                  {s.cards.map((x) => (
                    <div key={x.h} className={styles.card}>
                      <h3>{x.h}</h3>
                      <p>{inline(x.text)}</p>
                    </div>
                  ))}
                </div>
              )}
              {s.table && (
                <table>
                  <thead>
                    <tr>{s.table.head.map((x, k) => <th key={k} scope="col">{x}</th>)}</tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r, k) => (
                      <tr key={k}>{r.map((x, c) => <td key={c} data-label={s.table!.head[c]}>{inline(x)}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
