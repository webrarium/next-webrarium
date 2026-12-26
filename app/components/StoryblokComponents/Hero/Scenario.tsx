import Image from "next/image";
import styles from "./Scenario.module.css";

const STEPS = {
  uk: [
    { icon: "shopify", title: "Нове замовлення", text: "№1048, 1 240 грн", time: "14:02" },
    { icon: "card", title: "Оплату отримано", text: "Monobank", time: "14:03" },
    { icon: "parcel", title: "ТТН створено", text: "Нова пошта, наклейка вже друкується", time: "14:03" },
  ],
  en: [
    { icon: "shopify", title: "New order", text: "#1048, 1,240 UAH", time: "14:02" },
    { icon: "card", title: "Payment received", text: "Monobank", time: "14:03" },
    { icon: "parcel", title: "Shipping label created", text: "Nova Poshta, already printing", time: "14:03" },
  ],
};

/** Hero picture: one real scenario from order to Telegram, watched by Pupa. Plays once, then stays still. */
export default function Scenario({ en }: { en: boolean }) {
  const steps = en ? STEPS.en : STEPS.uk;
  return (
    <figure className={styles.scene}>
      <Image className={styles.pupa} src="/pupa.webp" width={100} height={54} sizes="100px" alt="" priority />
      <div className={styles.panel}>
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.title} style={{ "--i": i } as React.CSSProperties}>
              <span className={styles.icon} aria-hidden>
                <i style={{ WebkitMaskImage: `url(/logos/tools/${s.icon}.svg)`, maskImage: `url(/logos/tools/${s.icon}.svg)` }} />
              </span>
              <span className={styles.what}>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </span>
              <time>{s.time}</time>
            </li>
          ))}
          <li className={styles.last} style={{ "--i": 3 } as React.CSSProperties}>
            <span className={styles.icon} aria-hidden>
              <i style={{ WebkitMaskImage: "url(/logos/tools/telegram.svg)", maskImage: "url(/logos/tools/telegram.svg)" }} />
            </span>
            <span className={styles.bubble}>
              <b>{en ? "Order #1048 is ready to pack" : "Замовлення №1048 можна пакувати"}</b>
              <span>
                {en ? "Paid, label ready. The buyer has the tracking number." : "Оплачено, ТТН готова. Покупець отримав номер посилки."}
                <time>14:03</time>
              </span>
            </span>
          </li>
        </ol>
      </div>
      <figcaption>{en ? "A sample scenario for an online store" : "Приклад сценарію для інтернет-магазину"}</figcaption>
    </figure>
  );
}
