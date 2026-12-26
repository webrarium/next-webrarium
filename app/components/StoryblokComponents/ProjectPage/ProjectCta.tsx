import styles from "./ProjectPage.module.css";
import PupaIcon from "@/app/components/PupaIcon/PupaIcon";

/** Call to action shown near the end of every case, before the FAQ. */
export default function ProjectCta({ locale }: { locale: string }) {
  const en = locale === "en";
  return (
    <section className={styles.cta_section}>
      <div className="container">
        <div className={styles.cta}>
          <div className={styles.cta_text}>
            <PupaIcon size={56} animated="lively" bigEyes />
            <p className={styles.cta_kicker}>{en ? "Free consultation" : "Безкоштовна консультація"}</p>
            <h2 className={styles.cta_title}>{en ? "Have a similar task?" : "Маєте схожу задачу?"}</h2>
            <p className={styles.cta_desc}>
              {en
                ? "Tell us what needs to be done. In 30 minutes we'll go through your process, suggest a solution and give an honest estimate of time and budget."
                : "Розкажіть, що треба зробити. За 30 хвилин розберемо ваш процес, запропонуємо рішення й чесно оцінимо терміни та бюджет."}
            </p>
          </div>
          <div className={styles.cta_actions} data-main-cta>
            <a href="#contact" className={styles.cta_btn}>
              {en ? "Discuss your project →" : "Обговорити проєкт →"}
            </a>
            <a href="https://wa.me/380674614067" target="_blank" rel="noopener" className={styles.cta_link}>
              {en ? "Message on WhatsApp" : "Написати в WhatsApp"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
