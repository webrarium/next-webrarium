import Link from "next/link";
import styles from "./ProjectPage.module.css";
import { projectMeta } from "@/app/lib/project-meta";

export default function ProjectHeroPins({ slug, locale }: { slug: string; locale: string }) {
  const { cats } = projectMeta(slug, locale);
  return (
    <div className={styles.pins}>
      <span className={`${styles.pin} ${styles.pin_kind}`}>{locale === "en" ? "case study" : "кейс"}</span>
      {cats.map((c) =>
        c.href ? (
          <Link key={c.name} href={c.href} className={styles.pin}>
            {c.name}
          </Link>
        ) : (
          <span key={c.name} className={styles.pin}>
            {c.name}
          </span>
        )
      )}
    </div>
  );
}
