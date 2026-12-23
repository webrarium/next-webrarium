import { storyblokEditable, StoryblokComponent } from "@storyblok/react/rsc";
import style from "@/app/components/StoryblokComponents/ServicePage/ServicePage.module.css";
import Link from "next/link";
import { useParams } from "next/navigation";
import PupaIcon from "@/app/components/PupaIcon/PupaIcon";
import ToolIcons from "@/app/components/Blog/ToolIcons";
import { TOOLS } from "@/app/lib/blog-tools";
import { PRICES } from "@/app/content/prices";

const EMOJI = /^[\p{Extended_Pictographic}️‍\s]+/u;
const clean = (s: any) => (typeof s === "string" ? s.replace(EMOJI, "") : s);

/** Section title of a body block (for the contents list). */
function blockTitle(b: any): string {
  return clean(b?.title || b?.headline || "") || "";
}

export default function ServicePage({ blok }: { blok: any }) {
  const { locale, slug } = useParams();
  const en = locale === "en";
  const price = PRICES[String(slug || "")];
  const body: any[] = blok.body || [];
  // project cards stay full width below the article column
  const main = body.filter((b) => b.component !== "projects_grid");
  const wide = body.filter((b) => b.component === "projects_grid");
  const toc = main.map((b, i) => ({ id: `s-${i + 1}`, title: blockTitle(b) })).filter((x) => x.title);

  return (
    <main {...storyblokEditable(blok)} className={style.service_page}>
      <section className={style.hero_section}>
        <div className="container">
          <div className="breadcrumbs">
            <Link href={en ? "/en/services" : "/services"} className="bc_link">
              {en ? "services" : "послуги"}
            </Link>
            {blok.parent ? (
              <>
                <span> / </span>
                <Link href={blok.parent.href} className="bc_link">
                  {String(blok.parent.name).toLowerCase()}
                </Link>
              </>
            ) : null}
            <span> / </span>
            <span className="bc_current">{String(blok.title).toLowerCase()}</span>
          </div>
          <div className={style.hero_wrp}>
            {Array.isArray(blok.pins) && blok.pins.length ? (
              <div className={style.hero_pins}>
                <ToolIcons tools={blok.pins.map((k: string) => TOOLS[k]).filter(Boolean)} />
              </div>
            ) : null}
            <h1>{blok.title}</h1>
            <div className={style.subtitle}>{blok.subtitle}</div>
            {price ? (
              <ul className={style.prices} aria-label={en ? "Prices" : "Ціни"}>
                {(en ? price.en : price.uk).split(" · ").map((x) => (
                  <li key={x} className={style.price}>{x}</li>
                ))}
              </ul>
            ) : null}
            <div className={style.hero_ctas}>
              <a href="#contact" className={style.cta_primary}>
                {en ? "Discuss your project" : "Обговорити проєкт"}
              </a>
              <a href="https://wa.me/380674614067" target="_blank" rel="noopener" className={style.cta_secondary}>
                {en ? "Message on WhatsApp" : "Написати в WhatsApp"}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className={style.layout}>
          <div className={style.content}>
            {main.map((b, i) => (
              <div id={`s-${i + 1}`} key={b._uid} className={style.block}>
                <StoryblokComponent blok={{ ...b, title: clean(b.title), headline: clean(b.headline) }} />
              </div>
            ))}
          </div>
          <aside className={style.side}>
            <div className={style.side_sticky}>
              <div className={style.banner}>
                <PupaIcon size={56} animated="lively" bigEyes />
                <p className={style.banner_kicker}>{en ? "Free consultation" : "Безкоштовна консультація"}</p>
                <p className={style.banner_title}>{en ? "Let's look at your task" : "Розберемо вашу задачу"}</p>
                <p className={style.banner_text}>
                  {en
                    ? "30 minutes: we'll go through your process, suggest a solution and give an honest estimate of time and budget."
                    : "30 хвилин: розберемо ваш процес, запропонуємо рішення й чесно оцінимо терміни та бюджет."}
                </p>
                <a href="#contact" className={style.banner_btn}>
                  {en ? "Discuss your project →" : "Обговорити проєкт →"}
                </a>
                <a href="https://wa.me/380674614067" target="_blank" rel="noopener" className={style.banner_link}>
                  {en ? "Message on WhatsApp" : "Написати в WhatsApp"}
                </a>
                <p className={style.banner_slogan}>{en ? "Automate the boring. Grow the rest!" : "Автоматизуйте нудне. Розвивайте решту!"}</p>
              </div>
              {toc.length > 2 && (
                <nav className={style.toc} aria-label={en ? "Contents" : "Зміст"}>
                  <strong>{en ? "Contents" : "Зміст"}</strong>
                  <ol>
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`}>{t.title}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>
          </aside>
        </div>
      </div>

      {wide.map((b) => (
        <StoryblokComponent blok={{ ...b, title: clean(b.title) }} key={b._uid} />
      ))}
    </main>
  );
}
