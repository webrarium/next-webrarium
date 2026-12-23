import styles from "./PromoPrice.module.css";
import { PROMO, fmtUah, nbuRate, promoActive, regularUah } from "./promo";

const INCLUDED = {
  uk: [
    "Дизайн під ваш бренд і мобільна версія",
    "До 5 сторінок: про вас, послуги й ціни, роботи, контакти",
    "Онлайн-запис або форма заявки в Telegram",
    "Розмітка LocalBusiness для Google Карт і пошуку",
    "Зв'язка з профілем компанії в Google, карта й маршрут",
    "Search Console, GA4 і відстеження заявок",
    "Домен і хостинг оформлюємо на вас",
    "Запуск до тижня після отримання матеріалів",
  ],
  en: [
    "Design in your brand and a mobile version",
    "Up to 5 pages: about, services and prices, work, contacts",
    "Online booking or a request form to Telegram",
    "LocalBusiness markup for Google Maps and search",
    "Linked to your Google Business Profile, map and directions",
    "Search Console, GA4 and lead tracking",
    "Domain and hosting registered in your name",
    "Launch within a week of receiving your materials",
  ],
};

export async function PromoBar({ locale }: { locale: string }) {
  if (!promoActive()) return null;
  const regular = regularUah(await nbuRate());
  const en = locale === "en";
  return (
    <div className={styles.bar}>
      <div className={styles.bar_in}>
        <span>
          {en ? "New Year price until 31 December: " : "Новорічна ціна до 31 грудня: "}
          <s className={styles.old}>{fmtUah(regular)}</s>
          <b>{fmtUah(PROMO.promoUah)}</b>
        </span>
        <a href="#price">{en ? "What's included" : "Що входить"}</a>
      </div>
    </div>
  );
}

export async function PromoSection({ locale }: { locale: string }) {
  const rate = await nbuRate();
  const regular = regularUah(rate);
  const active = promoActive();
  const en = locale === "en";
  const rateTxt = rate.toFixed(2).replace(".", ",");
  return (
    <section id="price">
      <div className="container">
        <div className={styles.box}>
          <div>
            {active && <span className={styles.tag}>{en ? "New Year offer · until 31 December" : "Новорічна акція · до 31 грудня"}</span>}
            <h2>{en ? "Business card website price" : "Ціна сайту-візитки"}</h2>
            <p>{en ? "A finished site you can link from Instagram, Google Maps and messengers, ready to bring in bookings." : "Готовий сайт, який можна поставити в Instagram, Google Карти й месенджери, і який одразу приймає записи."}</p>
            <div className={styles.price}>
              <b>{fmtUah(active ? PROMO.promoUah : regular)}</b>
              {active && <s>{fmtUah(regular)}</s>}
            </div>
            <p className={styles.note}>
              {en
                ? `Regular price is $${PROMO.usdBase} at the official NBU rate (${rateTxt} UAH/$ today).${active ? " The New Year price is fixed in hryvnias for orders until 31 December." : ""}`
                : `Звичайна ціна — $${PROMO.usdBase} за офіційним курсом НБУ (сьогодні ${rateTxt} грн/$).${active ? " Новорічна ціна фіксована в гривнях для замовлень до 31 грудня." : ""}`}
            </p>
            <a href="#contact" className={styles.cta}>{en ? "Get a site at this price" : "Замовити за цією ціною"}</a>
          </div>
          <ul className={styles.list}>
            {(en ? INCLUDED.en : INCLUDED.uk).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Offer JSON-LD in UAH for the service schema. */
export async function promoOffer() {
  const rate = await nbuRate();
  const active = promoActive();
  const price = active ? PROMO.promoUah : regularUah(rate);
  return {
    "@type": "Offer",
    price,
    priceCurrency: "UAH",
    availability: "https://schema.org/InStock",
    ...(active ? { priceValidUntil: PROMO.untilDate } : {}),
    url: "https://webrarium.com/services/business-card-website#price",
  };
}
