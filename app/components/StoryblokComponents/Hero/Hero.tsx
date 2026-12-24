import { storyblokEditable } from "@storyblok/react/rsc";
import styles from "./Hero.module.css";
import Image from "next/image";
import Link from "next/link";
import { openCal } from "@/app/components/open-cal";

type Proof = { value: string; text: string; href: string };

/** Texts live in app/content/overrides.ts (home → hero). */
export default function Hero({ blok }: { blok: any }) {
  const proof: Proof[] = blok.proof || [];
  return (
    <section {...storyblokEditable(blok)} className={styles.hero_section}>
      <div className="container">
        <div className={styles.hero_wrp}>
          <p className={styles.slogan}>{blok.slogan}</p>
          <h1 className={styles.hero_title}>{blok.title}</h1>
          <p className={styles.subtitle}>{blok.subtitle}</p>
          <div className={styles.cta_btns_wrp} data-hero-cta>
            <button type="button" className={styles.hero_cta} onClick={openCal}>
              {blok.hero_cta_txt}
            </button>
            <p className={styles.cta_note}>
              {blok.cta_note} <a href="#contact">{blok.hero_cta_txt2}</a>
            </p>
          </div>
          <div className={"divider " + styles.edge}>
            <Image className={styles.pupa} src="/pupa.webp" width={100} height={54} sizes="100px" alt="" priority />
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
      </div>
    </section>
  );
}
