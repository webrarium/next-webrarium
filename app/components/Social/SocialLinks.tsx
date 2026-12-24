import styles from "./SocialLinks.module.css";
import { TELEGRAM_URL } from "@/app/lib/telegram";

export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/webrarium/", icon: "instagram" },
  { name: "Facebook", href: "https://www.facebook.com/wewebrarium", icon: "facebook" },
  { name: "Threads", href: "https://www.threads.com/@webrarium", icon: "threads" },
  { name: "Telegram", href: TELEGRAM_URL, icon: "telegram" },
  { name: "WhatsApp", href: "https://wa.me/380674614067", icon: "whatsapp" },
];

/** Round brand-green social buttons, used in the footer and the contact block. */
export default function SocialLinks({ size = "md", label }: { size?: "md" | "lg"; label?: string }) {
  return (
    <div className={`${styles.wrp} ${size === "lg" ? styles.lg : ""}`}>
      {label && <span className={styles.label}>{label}</span>}
      <ul className={styles.list}>
        {SOCIALS.map((s) => (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noopener" aria-label={s.name} title={s.name} className={styles.btn}>
              <span className={styles.icon} style={{ WebkitMaskImage: `url(/logos/tools/${s.icon}.svg)`, maskImage: `url(/logos/tools/${s.icon}.svg)` }} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
