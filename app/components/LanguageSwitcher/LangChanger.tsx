"use client";

import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { i18nConfig } from "@/i18nConfig";
import styles from "@/app/components/LanguageSwitcher/LangChanger.module.css";
import { ChangeEvent } from "react";

export default function LanguageChanger() {
  const router = useRouter();
  const currentPathname = usePathname();
  // The URL decides the language of the page (/en/… is English); the cookie can disagree with it.
  const currentLocale = /^\/en(\/|$)/.test(currentPathname) ? "en" : "uk";

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newLocale = e.target.value;

    // set cookie for next-i18n-router
    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = date.toUTCString();
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${expires};path=/`;

    // Blog articles have different slugs per language, so follow the page's hreflang link first.
    const alternate = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${newLocale}"]`);
    const bare = currentPathname.replace(/^\/(uk|en)(?=\/|$)/, "") || "/";
    router.push(alternate ? new URL(alternate.href).pathname : newLocale === "en" ? `/en${bare === "/" ? "" : bare}` : bare);

    router.refresh();
  };

  return (
    <div className={styles.lang_wrp}>
      {i18nConfig.locales.map((lang, index) => (
        <div key={index}>
          <input
            type="radio"
            id={`language${index}`}
            name="language"
            value={lang}
            checked={currentLocale === lang}
            onChange={handleChange}
          />
          <label htmlFor={`language${index}`}>{i18nConfig.names[index]}</label>
        </div>
      ))}
    </div>
  );
}
