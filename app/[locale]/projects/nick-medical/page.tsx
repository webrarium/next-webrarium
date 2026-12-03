import type { Metadata } from "next";
import { breadcrumbLd, ldJson } from "@/app/lib/seo";
import { BASEURL } from "@/app/lib/constances";
import Image from "next/image";
import Link from "next/link";
import GlobalContacts from "@/app/components/GlobalContacts";
import styles from "@/app/components/StoryblokComponents/ProjectPage/ProjectPage.module.css";
import c from "./case.module.css";
import ToolIcons from "@/app/components/Blog/ToolIcons";
import { projectMeta } from "@/app/lib/project-meta";
import ProjectHeroPins from "@/app/components/StoryblokComponents/ProjectPage/ProjectHeroPins";
import SiteButton from "@/app/components/StoryblokComponents/ProjectPage/SiteButton";
import ProjectCta from "@/app/components/StoryblokComponents/ProjectPage/ProjectCta";

/**
 * Nick Medical case study. Draft for internal review: noindex, not linked anywhere,
 * not in the sitemap. Ukrainian only for now.
 */
export const dynamicParams = false;
export function generateStaticParams() {
  // Ukrainian text only; /en renders the same draft so a stored "en" language cookie does not 404
  return [{ locale: "uk" }, { locale: "en" }];
}

const TITLE = "Онлайн-запис і CRM для медичного центру Нік Медікал";
const SUBTITLE =
  "Власна система онлайн-запису на сайті клініки: розклад лікарів, кабінет реєстратури, застосунок для лікарів, база з 2 160 пацієнтів і сповіщення в Telegram.";
const M = "/cases/nick-medical";

const OG = { url: "/og/og-nick-medical.jpg", width: 1200, height: 630, alt: "Онлайн-запис і CRM для медичного центру Нік Медікал: календар записів" };

export const metadata: Metadata = {
  title: `${TITLE} | Webrarium`,
  description: SUBTITLE,
  alternates: { canonical: "/projects/nick-medical" },
  openGraph: {
    type: "article",
    url: "/projects/nick-medical",
    siteName: "Webrarium",
    locale: "uk_UA",
    title: `Кейс: ${TITLE}`,
    description: SUBTITLE,
    images: [OG],
  },
  twitter: { card: "summary_large_image", title: `Кейс: ${TITLE}`, description: SUBTITLE, images: [OG] },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

function Video({ src, poster, phone, caption }: { src: string; poster: string; phone?: boolean; caption?: string }) {
  return (
    <figure className={`${c.media} ${phone ? c.phone : c.wide}`}>
      <video src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" />
      {caption && <figcaption className={c.caption}>{caption}</figcaption>}
    </figure>
  );
}

function Shot({ src, w, h, alt, caption, phone }: { src: string; w: number; h: number; alt: string; caption?: string; phone?: boolean }) {
  return (
    <figure className={`${c.media} ${phone ? c.phone : c.wide}`}>
      <Image src={src} width={w} height={h} alt={alt} sizes="(max-width: 1200px) 100vw, 1200px" />
      {caption && <figcaption className={c.caption}>{caption}</figcaption>}
    </figure>
  );
}

export default function NickMedicalCase({ params: { locale } }: { params: { locale: string } }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson([
          breadcrumbLd([{ name: "Головна", path: "/" }, { name: "Проєкти", path: "/projects" }, { name: TITLE, path: "/projects/nick-medical" }], "uk"),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: TITLE,
            description: SUBTITLE,
            image: [`${BASEURL}${OG.url}`],
            url: `${BASEURL}/projects/nick-medical`,
            mainEntityOfPage: `${BASEURL}/projects/nick-medical`,
            inLanguage: "uk",
            articleSection: "Кейси",
            keywords: "онлайн-запис, CRM для клініки, автоматизація, WordPress, Telegram",
            author: { "@type": "Organization", name: "Webrarium", url: BASEURL },
            publisher: { "@type": "Organization", name: "Webrarium", url: BASEURL, logo: `${BASEURL}/logo-512.png` },
          },
        ])}
      />
      <main className={styles.project_page}>
        <section className={styles.project_hero_section}>
          <div className="container">
            <div className="breadcrumbs">
              <Link href="/projects" className="bc_link">проєкти</Link>
              <span> / </span>
              <span className="bc_current">Нік Медікал</span>
            </div>
            <div className={styles.hero_grid}>
              <div className={styles.project_hero}>
                <ProjectHeroPins slug="nick-medical" locale="uk" />
                <h1 className={styles.title}>{TITLE}</h1>
                <p className={styles.subtitle}>{SUBTITLE}</p>
                <ToolIcons tools={projectMeta("nick-medical", "uk").tools} />
                <div className={styles.hero_ctas}>
                  <a href="#contact" className={styles.cta_primary}>Обговорити проєкт</a>
                  <SiteButton link={{ url: "https://nic-medical.ua" }} />
                </div>
              </div>
              <figure className={styles.frame}>
                <div className={styles.frame_bar} aria-hidden="true"><i /><i /><i /><span>nic-medical.ua/wp-admin</span></div>
                <Image src={`${M}/calendar.jpg`} width={1600} height={1013} alt="Календар записів у CRM" className={styles.project_cover} sizes="(max-width: 1000px) 100vw, 640px" priority />
              </figure>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>Контекст і завдання</h2>
            <p>
              Нік Медікал — медичний центр у Вишгороді: гінекологія, УЗД, репродуктологія, аналізи, ведення вагітності. Онлайн-запис
              працював через сторонній віджет у окремому вікні. Клієнтська база лежала в іншому сервісі, ціни підтягувалися з
              Google-таблиці, а послуги й лікарі жили на сайті окремо. Чотири джерела даних не були пов&apos;язані між собою, і кожне
              доводилося оновлювати вручну.
            </p>
            <p>
              Клініка хотіла мати онлайн-запис на власному сайті з власною базою. Без абонплати за сторонні сервіси, у фірмовому стилі
              і з повною картиною того, звідки приходять пацієнти.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <div className={styles.challenge_instruments_wrp}>
              <div className={styles.c_i_item}>
                <h3>Виклики</h3>
                <p>
                  <strong>Один розклад для всіх.</strong> Коли реєстратура веде розклад в одному місці, а сайт записує в інше, рано чи
                  пізно двоє пацієнтів потрапляють на той самий час. Тому все, що стосується запису, мало жити в одній системі.
                </p>
                <p>
                  <strong>Повільна сторінка цін.</strong> Сайт при кожному відкритті окремо звертався до Google-таблиці за кожну
                  категорію послуг, і пацієнт чекав кілька секунд до першого рядка.
                </p>
                <p>
                  <strong>Перехід без зупинки роботи.</strong> Клініка щодня приймає пацієнтів. Нову систему треба було зібрати й
                  перевірити на живому сайті так, щоб пацієнти й реєстратура цього не помітили.
                </p>
              </div>
              <div className={styles.c_i_item}>
                <h3>Інструменти</h3>
                <p>Власний модуль запису для WordPress із базою на хостингу клініки та єдиним API для сайту, адмінки й застосунку.</p>
                <div className={c.tags}>
                  {["WordPress", "PHP", "MySQL", "REST API", "PWA", "Telegram Bot API", "Google Calendar", "Google Maps", "GA4"].map((t) => (
                    <span key={t} className={c.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>Що ми зробили</h2>
            <h3>Онлайн-запис на сайті</h3>
            <p>
              Пацієнт починає з лікаря, послуги чи зручного часу, у будь-якому порядку. Можна обрати кілька послуг, і система одразу
              рахує загальну тривалість і вартість. У календарі активні лише дні з вільним часом. Слоти розраховуються з графіка лікаря
              з урахуванням перерв, відпусток і вже зроблених записів. Захист від подвійного запису ми перевірили навантаженням: з
              десяти одночасних спроб записатися на той самий час проходить рівно одна.
            </p>
            <p>
              Запис відкривається з кнопки на кожній сторінці: на комп&apos;ютері це бічна панель, на телефоні вікно на весь екран. Після
              запису пацієнт одним натиском додає візит у Google Календар, Apple Календар чи Outlook, прокладає маршрут у Google Maps,
              телефонує в клініку або підключає нагадування в Telegram. Сторінку запису можна встановити на телефон як застосунок.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <h3>Кабінет реєстратури</h3>
            <p>
              В адмінці сайту з&apos;явився календар з окремою колонкою для кожного лікаря. Є вигляд за день, тиждень і місяць і фільтр за
              кабінетами. Реєстратор створює запис із дзвінка, змінює час і тривалість, переносить або скасовує візит, позначає, що
              пацієнт прийшов і оплатив. Пошук працює за телефоном, прізвищем чи email.
            </p>
            <Video
              src={`${M}/crm.mp4`}
              poster={`${M}/crm-poster.jpg`}
              caption="Календар реєстратури, картка запису, база пацієнтів і аналітика. Імена й контакти пацієнтів замінено вигаданими."
            />
          </div>
        </section>

        <section>
          <div className="container">
            <div className={c.split}>
              <div>
                <h3>Застосунок для лікарів</h3>
                <p>
                  Кабінет лікар встановлює на телефон з браузера, без App Store і Google Play. Він бачить свої записи за день, тиждень
                  чи місяць, змінює статуси й позначає оплату. Зателефонувати пацієнтові можна одним дотиком прямо з картки запису, а
                  коли пацієнт телефонує сам, лікар за кілька секунд додає його на вільний час. Під час введення номера кабінет
                  підказує, чи є цей пацієнт уже в базі.
                </p>
                <p>
                  Дані ті самі, що в адмінці, й оновлюються одразу. Права розділено за ролями: лікар, адміністратор і керівник бачать
                  лише своє.
                </p>
              </div>
              <Video src={`${M}/doctor-app.mp4`} poster={`${M}/app-poster.jpg`} phone />
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h3>Сповіщення та нагадування</h3>
            <p>
              Про кожен новий запис адміністратор і менеджер одразу отримують повідомлення в Telegram і можуть підтвердити візит прямо
              з чату. Пацієнтам, які підключили бота клініки, нагадування приходить за добу і за 3 години до прийому. З картки
              пацієнта можна написати йому одразу або запланувати повідомлення на потрібний час.
            </p>
            <h3 style={{ marginTop: "2.5rem" }}>База пацієнтів</h3>
            <p>
              До системи перенесено близько 2 160 пацієнтів. У картці є контакти, історія візитів із сумами, канал, через який пацієнт
              прийшов уперше, і кнопки, щоб написати в Telegram чи зателефонувати. Базу можна вивантажити в Excel і завантажити назад.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <h3>Аналітика</h3>
            <p>
              Воронка запису показує, скільки людей відкрили форму, обрали час, перейшли до контактів і записалися. Для кожного запису
              видно джерело (Google, реклама, Instagram, Facebook, прямі заходи) і сторінку, з якої він почався. Окремо рахуються
              записи реєстратури й сума візитів, що відбулися.
            </p>
            <Shot src={`${M}/analytics.jpg`} w={1600} h={803} alt="Аналітика онлайн-запису: воронка і джерела пацієнтів" />
            <h3 style={{ marginTop: "2.5rem" }}>Безпека даних</h3>
            <p>
              Усі дані зберігаються на хостингу клініки, сторонні сервіси до них доступу не мають. Щоночі робиться резервна копія
              бази, останні 14 копій лежать на сервері, і будь-яку можна завантажити з адмінки.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>Результати</h2>
            <div className={styles.project_results_grid}>
              {[
                ["1 база", "Онлайн-запис, розклад, пацієнти й ціни зберігаються в одній системі клініки, без абонплати за сторонні сервіси запису."],
                ["2 160", "пацієнтів перенесено до нової бази з історією та контактами."],
                ["5 лікарів", "працюють у спільному розкладі: реєстратура в календарі на комп'ютері, лікарі в кабінеті на телефоні."],
                ["1 API", "для сайту, адмінки й застосунку лікаря. Та сама система стане основою для майбутнього мобільного застосунку клініки."],
              ].map(([big, txt]) => (
                <div key={big} className={styles.projects_results_card}>
                  <span className={c.big}>{big}</span>
                  <p className={styles.results_txt}>{txt}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <ProjectCta locale="uk" />
      </main>
      <GlobalContacts locale={locale} />
    </>
  );
}
