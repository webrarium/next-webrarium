import styles from "./Blog.module.css";
import type { Tool } from "@/app/lib/blog-tools";

/** Row of small brand-green service icons; the name shows on hover and to screen readers. */
export default function ToolIcons({ tools, small = false }: { tools: Tool[]; small?: boolean }) {
  if (!tools.length) return null;
  return (
    <ul className={`${styles.tools} ${small ? styles.tools_sm : ""}`} aria-label="Tools">
      {tools.map((t) => (
        <li key={t.key} className={styles.tool} title={t.name}>
          <span className={styles.tool_icon} style={{ WebkitMaskImage: `url(${t.file})`, maskImage: `url(${t.file})` }} aria-hidden />
          <span className={styles.tool_name}>{t.name}</span>
        </li>
      ))}
    </ul>
  );
}
