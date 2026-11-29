import Link from "next/link";
import styles from "./Calculator.module.css";
import { MODELS } from "@/app/lib/ai-prices";

/** Big promo banner leading to the chatbot cost calculator. */
export default function CalcBanner({ locale }: { locale: "uk" | "en" }) {
  const en = locale === "en";
  const href = en ? "/en/blog/kalkuliator-vartosti-chat-bota" : "/blog/kalkuliator-vartosti-chat-bota";
  return (
    <Link href={href} className={styles.banner}>
      <span className={styles.banner_icon} aria-hidden>
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2.5" width="16" height="19" rx="3" />
          <rect x="7" y="5.5" width="10" height="4" rx="1" />
          <path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01M16 16.5h.01" strokeWidth="2.6" />
        </svg>
      </span>
      <span className={styles.banner_body}>
        <span className={styles.banner_kicker}>{en ? "Exact calculation" : "Точний прорахунок"}</span>
        <span className={styles.banner_title}>{en ? "Chatbot cost calculator" : "Калькулятор вартості чат-бота"}</span>
        <span className={styles.banner_text}>
          {en
            ? "Enter your number of conversations and see the monthly AI bill for every model, the manager hours saved and the payback period."
            : "Введіть кількість діалогів і побачите щомісячну оплату AI для кожної моделі, звільнені години менеджерів і термін окупності."}
        </span>
        <span className={styles.banner_facts}>
          <span>{MODELS.length} {en ? "Claude, GPT and Gemini models" : "моделей Claude, GPT і Gemini"}</span>
          <span>{en ? "official list prices" : "офіційні прайси"}</span>
          <span>{en ? "NBU exchange rate" : "курс НБУ"}</span>
        </span>
      </span>
      <span className={styles.banner_btn}>{en ? "Calculate the cost →" : "Порахувати вартість →"}</span>
    </Link>
  );
}
