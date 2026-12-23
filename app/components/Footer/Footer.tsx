import Link from "next/link";
import SocialLinks from "@/app/components/Social/SocialLinks";
import styles from "./Footer.module.css";
import PupaIcon from "../PupaIcon/PupaIcon";

export default async function Footer({ locale }: { locale: string }) {
  // get current year
  const date = new Date();
  let year = date.getFullYear();
  // get navlinks from SB header component
  const data = await fetch(
    `https://api.storyblok.com/v2/cdn/stories/header?version=published&token=${process.env.STORYBLOK_ACCESS_TOKEN}&language=${locale}`
  ).then((response) => response.json());

  return (
    <footer>
      <div className="container">
        <div className="divider"></div>
        <div className={styles.f_top}>
          <Link href="/" className={styles.f_brand} aria-label="Webrarium">
            <PupaIcon size={160} animated="lively" bigEyes />
            <span>webrarium</span>
          </Link>
          <p className={styles.f_slogan}>
            {locale === "en" ? (
              <>Automate the boring.<br />Grow the rest!</>
            ) : (
              <>Автоматизуйте нудне.<br />Розвивайте решту!</>
            )}
          </p>
        </div>
        <nav className={styles.f_nav}>
          <ul>
            {data.story.content.nav.map((navlink: any) => (
              <li key={navlink._uid}>
                <Link href={navlink.nav_link.url}>{navlink.nav_text}</Link>
              </li>
            ))}
            <li>
              <Link href={locale === "en" ? "/en/blog" : "/blog"}>{locale === "en" ? "blog" : "блог"}</Link>
            </li>
            <li>
              <Link href={locale === "en" ? "/en/services/website-development-lviv" : "/services/website-development-lviv"}>
                {locale === "en" ? "websites in Lviv" : "сайти у Львові"}
              </Link>
            </li>
            {[
              ["website-development-kyiv", "websites in Kyiv", "сайти у Києві"],
              ["website-for-clinic", "for clinics", "для клінік"],
              ["website-for-lawyer", "for lawyers", "для юристів"],
              ["website-for-psychologist", "for psychologists", "для психологів"],
              ["website-for-school", "for schools", "для шкіл і курсів"],
              ["website-for-restaurant", "for restaurants", "для ресторанів"],
              ["website-audit", "website audit", "аудит сайту"],
            ].map(([slug, en, uk]) => (
              <li key={slug}>
                <Link href={`${locale === "en" ? "/en" : ""}/services/${slug}`}>{locale === "en" ? en : uk}</Link>
              </li>
            ))}
            <li>
              <Link href={locale === "en" ? "/en/uikit" : "/uikit"}>ui/ux kit</Link>
            </li>
          </ul>
        </nav>
        <div className={styles.f_social}>
          <SocialLinks />
        </div>
        <p className={styles.copyright}>
          <small>
            &copy;{year} Webrarium.
            {locale === "en" ? " All rights reserved." : " Всі права захищено."}
            <Link href="/privacy-policy">
              {locale === "en"
                ? " Privacy Policy"
                : " Політика конфіденційності"}
            </Link>
          </small>
        </p>
      </div>
    </footer>
  );
}
