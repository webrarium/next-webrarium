export const i18nConfig = {
  locales: ["uk", "en"],
  defaultLocale: "uk",
  names: ["Солов'їною", "English"],
  // No redirects by browser language: Ukrainian URLs always serve Ukrainian
  // (Google advises against language redirects; hreflang links the versions).
  // A NEXT_LOCALE cookie set by the language switcher still wins.
  localeDetector: false as const,
};

// module.exports = i18nConfig;
