import Link from "next/link";
import styles from "./CaseSteps.module.css";

type Step = { h: string; text: string; link?: { text: string; href: string } };
export type CaseStepsData = {
  title: string;
  lead?: string;
  stages: { title: string; result: string; steps: Step[] }[];
  facts?: { title: string; rows: [string, string][] };
  proof?: { title: string; value: string; label: string; text: string };
};

/** How-to section of a case: stages with numbered step cards, then a facts table and a proof card. */
export default function CaseSteps({ blok }: { blok: CaseStepsData }) {
  let n = 0;
  return (
    <section>
      <div className="container">
        <h2>{blok.title}</h2>
        {blok.lead && <p className={styles.lead}>{blok.lead}</p>}
        <div className={styles.stages}>
          {blok.stages.map((s) => (
            <div key={s.title} className={styles.stage}>
              <div className={styles.head}>
                <h3>{s.title}</h3>
                <p>{s.result}</p>
              </div>
              <ol className={styles.steps} start={n + 1}>
                {s.steps.map((x) => (
                  <li key={x.h} className={styles.step}>
                    <span className={styles.num} aria-hidden="true">{String(++n).padStart(2, "0")}</span>
                    <h4>{x.h}</h4>
                    <p>
                      {x.text}
                      {x.link && (
                        <>
                          {" "}
                          <Link href={x.link.href}>{x.link.text}</Link>
                        </>
                      )}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        {(blok.facts || blok.proof) && (
          <div className={styles.bottom}>
            {blok.facts && (
              <div className={styles.panel}>
                <h3>{blok.facts.title}</h3>
                <dl>
                  {blok.facts.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {blok.proof && (
              <div className={`${styles.panel} ${styles.proof}`}>
                <h3>{blok.proof.title}</h3>
                <p className={styles.value}>
                  <b>{blok.proof.value}</b>
                  <span>{blok.proof.label}</span>
                </p>
                <p>{blok.proof.text}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
