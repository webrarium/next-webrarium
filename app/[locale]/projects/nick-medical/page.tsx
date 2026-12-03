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
            keywords: "онлайн-запис до лікаря, CRM для клініки, кабінет реєстратури, застосунок для лікарів, нагадування пацієнтам, Telegram, Viber, WordPress",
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
                <video
                  className={styles.project_cover}
                  src={`${M}/crm.mp4`}
                  poster={`${M}/crm-poster.jpg`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Скринкаст CRM клініки: календар записів, картка запису, база пацієнтів і аналітика"
                />
              </figure>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>Онлайн-запис у клініці: що було до нас</h2>
            <p>
              Нік Медікал — медичний центр у Вишгороді: гінекологія, УЗД, репродуктологія, аналізи, ведення вагітності.{" "}
              <strong>Онлайн-запис на прийом</strong> працював через сторонній віджет запису в окремому вікні. Клієнтська база лежала в
              іншому сервісі, ціни підтягувалися з Google-таблиці, а послуги й лікарі жили на сайті окремо. Чотири джерела даних не були
              пов&apos;язані між собою, і кожне доводилося оновлювати вручну.
            </p>
            <p>
              Клініка хотіла мати <strong>онлайн-запис на власному сайті</strong> з власною базою: без абонплати за сторонні сервіси, у
              фірмовому стилі і з повною картиною того, звідки приходять пацієнти.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <div className={styles.challenge_instruments_wrp}>
              <div className={styles.c_i_item}>
                <h3>Виклики</h3>
                <p className={c.label}>Один розклад для всіх</p>
                <p>
                  Коли реєстратура веде розклад в одному місці, а сайт записує в інше, рано чи пізно двоє пацієнтів потрапляють на той
                  самий час. Тому все, що стосується запису, мало жити в одній системі.
                </p>
                <p className={c.label}>Повільна сторінка цін</p>
                <p>
                  Сайт при кожному відкритті окремо звертався до Google-таблиці за кожну категорію послуг, і пацієнт чекав кілька секунд
                  до першого рядка.
                </p>
                <p className={c.label}>Перехід без зупинки роботи</p>
                <p>
                  Клініка щодня приймає пацієнтів. Нову систему треба було зібрати й перевірити на живому сайті так, щоб пацієнти й
                  реєстратура цього не помітили.
                </p>
              </div>
              <div className={styles.c_i_item}>
                <h3>Інструменти</h3>
                <p>Власний модуль запису для WordPress із базою на хостингу клініки та єдиним API для сайту, адмінки й застосунку.</p>
                <div className={c.tags}>
                  {["WordPress", "PHP", "MySQL", "REST API", "PWA", "Telegram Bot API", "Viber", "Google Calendar", "Google Maps", "GA4"].map((t) => (
                    <span key={t} className={c.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>Онлайн-запис до лікаря на сайті клініки</h2>
            <p>
              Пацієнт починає з <strong>лікаря, послуги чи зручного часу</strong>, у будь-якому порядку. Можна обрати кілька послуг, і
              система одразу рахує загальну тривалість і вартість. У календарі активні лише дні з вільним часом.{" "}
              <strong>Вільні слоти</strong> розраховуються з графіка лікаря з урахуванням перерв, відпусток і вже зроблених записів.
              Захист від <strong>подвійного запису</strong> ми перевірили навантаженням: з десяти одночасних спроб записатися на той
              самий час проходить рівно одна.
            </p>
            <p>
              Запис відкривається з кнопки на кожній сторінці: на комп&apos;ютері це бічна панель, на телефоні вікно на весь екран. На
              сторінці лікаря форма вже знає, до кого записуватись. Після запису пацієнт одним натиском додає візит у{" "}
              <strong>Google Календар, Apple Календар чи Outlook</strong>, прокладає маршрут у Google Maps, телефонує в клініку або
              підключає нагадування в Telegram чи Viber. Сторінку запису можна <strong>встановити на телефон як застосунок (PWA)</strong>.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>CRM для клініки: кабінет реєстратури</h2>
            <p>
              В адмінці сайту з&apos;явився <strong>календар записів</strong> з окремою колонкою для кожного лікаря. Є вигляд за день,
              тиждень і місяць і фільтр за кабінетами. Реєстратор створює запис із дзвінка, змінює час і тривалість, переносить або
              скасовує візит, позначає, що пацієнт прийшов і оплатив. Пошук працює за телефоном, прізвищем чи email, а новий запис
              одразу підказує пацієнтів з бази.
            </p>
            <p>
              <strong>Графік лікарів</strong> налаштовується без розробника: тижневі години, шаблони графіка, відпустки й лікарняні, а
              клік на ім&apos;я лікаря в календарі змінює графік лише на цей день. Послуги перетягуються в потрібному порядку,
              вмикаються й вимикаються, ціна й тривалість змінюються прямо в списку.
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
                <h2>Застосунок для лікарів на телефоні</h2>
                <p>
                  Кабінет лікар <strong>встановлює на телефон з браузера</strong>, без App Store і Google Play. Він бачить свої записи
                  за день, тиждень чи місяць, змінює статуси й позначає оплату. Зателефонувати пацієнтові можна одним дотиком прямо з
                  картки запису, а коли пацієнт телефонує сам, лікар за кілька секунд додає його на вільний час, обравши послуги з
                  пошуком і категоріями на шкалі дня.
                </p>
                <p>
                  Дані ті самі, що в адмінці, й оновлюються одразу. Лікар бачить лише свої записи, реєстратура бачить усіх.
                </p>
              </div>
              <Video src={`${M}/doctor-app.mp4`} poster={`${M}/app-poster.jpg`} phone />
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>Нагадування пацієнтам у Telegram, Viber і на пошту</h2>
            <p>
              Про кожен новий запис адміністратор отримує повідомлення в <strong>Telegram</strong> з кнопками «Підтвердити» і
              «Скасувати», а персонал клініки ще й лист на пошту. Пацієнт одразу отримує <strong>email-підтвердження</strong> з файлом
              для календаря.
            </p>
            <p>
              Месенджери не дозволяють бізнесу першим писати на номер телефону, тому на екрані «Ви записані» є дві кнопки з одноразовим
              кодом: пацієнт один раз відкриває <strong>бота клініки в Telegram чи Viber</strong>, і відтоді кожен його візит отримує{" "}
              <strong>нагадування за добу і за 3 години</strong>. Якщо клініка скасовує прийом, пацієнт дізнається про це там само.
            </p>
            <p>
              З картки пацієнта реєстратура пише йому одразу або <strong>планує повідомлення</strong> на потрібний час. Тексти
              нагадувань клініка редагує сама в налаштуваннях, з підстановкою лікаря, дати, часу й кабінету.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>База пацієнтів і перенесення з інших систем</h2>
            <p>
              До системи перенесено близько <strong>2 160 пацієнтів</strong>. У картці є контакти, історія візитів із сумами, канал,
              через який пацієнт прийшов уперше, і кнопки, щоб написати в Telegram чи зателефонувати. Базу можна вивантажити в Excel і
              завантажити назад.
            </p>
            <p>
              Лікарі й послуги з цінами та тривалістю підтягнулися з попереднього сервісу запису під час встановлення, а візити з попередньої системи
              переносяться <strong>повторюваним імпортом</strong>: другий запуск оновлює час і статус, а не створює дублікати. Так
              клініка перейшла на нову систему без паузи в роботі.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>Прайс-лист клініки з Excel</h2>
            <p>
              Ціни тепер завантажуються з <strong>Excel-файлу клініки</strong>. Сторінка «Ціни» на сайті показує їх одразу, без
              звернень до Google-таблиці, тому відкривається швидко, а послуги в онлайн-записі отримують ті самі ціни. Оновити прайс
              означає завантажити новий файл.
            </p>
          </div>
        </section>

        <section>
          <div className="container">
            <h2>Аналітика онлайн-запису: звідки приходять пацієнти</h2>
            <p>
              <strong>Воронка запису</strong> показує, скільки людей відкрили форму, обрали час, перейшли до контактів і записалися. Для
              кожного запису видно <strong>джерело</strong> (Google, реклама, Instagram, Facebook, прямі заходи) і сторінку, з якої він
              почався. Окремо рахуються записи реєстратури й сума візитів, що відбулися.
            </p>
            <Shot src={`${M}/analytics.jpg`} w={1600} h={803} alt="Аналітика онлайн-запису: воронка і джерела пацієнтів" />
          </div>
        </section>

        <section>
          <div className="container">
            <h2>Ролі, доступи й безпека медичних даних</h2>
            <p>
              У системі є ролі <strong>Керівник, Адміністратор, Лікар і Медсестра</strong>. Права кожної ролі вмикаються галочками, доступ
              співробітника можна закрити миттєво, а <strong>журнал дій</strong> показує, хто й що змінював.
            </p>
            <p>
              Усі дані зберігаються <strong>на хостингу клініки</strong>, сторонні сервіси до них доступу не мають. Щоночі робиться{" "}
              <strong>резервна копія</strong> бази: останні 14 копій лежать на сервері, і копія приходить на пошту. Форма запису
              захищена від ботів і масових заявок, вимагає згоди на обробку персональних даних і перевіряє український номер телефону.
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
