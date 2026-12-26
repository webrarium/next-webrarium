import { storyblokEditable } from "@storyblok/react/rsc";
import styles from "./Hero.module.css";
import Link from "next/link";
import { useParams } from "next/navigation";
import { openCal } from "@/app/components/open-cal";
import Scenario from "./Scenario";

type Proof = { value: string; text: string; href: string };

/** Texts live in app/content/overrides.ts (home → hero). */
export default function Hero({ blok }: { blok: any }) {
  const en = useParams()?.locale === "en";
  const proof: Proof[] = blok.proof || [];
  return (
    <section {...storyblokEditable(blok)} className={styles.hero_section}>
      <div className="container">
        <div className={styles.split}>
          <div className={styles.text}>
            <h1 className={styles.hero_title}>{blok.title}</h1>
            <p className={styles.subtitle}>{blok.subtitle}</p>
            <div className={styles.cta_btns_wrp} data-main-cta>
              <button type="button" className={styles.hero_cta} onClick={openCal}>
                {blok.hero_cta_txt}
              </button>
              <p className={styles.cta_note}>
                {blok.cta_note} <a href="#contact">{blok.hero_cta_txt2}</a>
              </p>
            </div>
          </div>
          <Scenario en={en} />
        </div>
        <ul className={styles.proof}>
          {proof.map((p) => (
            <li key={p.value}>
              <Link href={p.href}>
                <b>{p.value}</b>
                <span>{p.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
