/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language
 */

/** Languages of the website with the paths of their home pages. */
export const LOCALES = { en: "/", be: "/be", ru: "/ru" } as const;

/** Language of the website. */
export type Locale = keyof typeof LOCALES;

/** Language of the pages without a language in the address. */
export const DEFAULT_LOCALE: Locale = "en";

/** Paths of one page in each language. */
export type LocalePaths = Record<Locale, string>;

/** Checks that the website is translated into a language. */
export function isLocale(language: string): language is Locale {
  return Object.hasOwn(LOCALES, language);
}

/** Builds the paths of a page in each language from its path in the default language. */
export function localePaths(path: string): LocalePaths {
  return {
    en: path,
    be: `${LOCALES.be}${path}`,
    ru: `${LOCALES.ru}${path}`,
  };
}

/**
 * Chooses the language of a page from the Accept-Language header.
 *
 * - takes the languages in the order of the header
 * - returns the first one that the website has
 * - returns the default language if there is none
 */
export function pickLocale(header: string | null): Locale {
  const languages = (header ?? "")
    .split(",")
    .map((item) => item.trim().slice(0, 2).toLowerCase());
  return languages.find(isLocale) ?? DEFAULT_LOCALE;
}
