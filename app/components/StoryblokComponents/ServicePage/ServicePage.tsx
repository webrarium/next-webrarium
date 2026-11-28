import { storyblokEditable, StoryblokComponent } from "@storyblok/react/rsc";
import style from "@/app/components/StoryblokComponents/ServicePage/ServicePage.module.css";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ServicePage({ blok }: { blok: any }) {
  // get locale
  const { locale } = useParams();
  return (
    <main {...storyblokEditable(blok)}>
      <section className={style.hero_section}>
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/services" className="bc_link">
              {locale === "en" ? "services" : "послуги"}
            </Link>
            <span> / </span>
            <span className="bc_current">{blok.title}</span>
          </div>
          <div className={style.hero_wrp}>
            <h1>{blok.title}</h1>
            <div className={style.subtitle}>{blok.subtitle}</div>
            <div className={style.hero_ctas}>
              <a href="#contact" className={style.cta_primary}>
                {locale === "en" ? "Discuss your project" : "Обговорити проєкт"}
              </a>
              <a href="https://wa.me/380674614067" target="_blank" rel="noopener" className={style.cta_secondary}>
                {locale === "en" ? "Message on WhatsApp" : "Написати в WhatsApp"}
              </a>
            </div>
          </div>
          <div className={`divider ${style.hero_divider}`}></div>
        </div>
      </section>
      {blok.body.map((nestedBlok: any) => (
        <StoryblokComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </main>
  );
}
