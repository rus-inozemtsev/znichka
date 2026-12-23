/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language
 */

/** Languages of the website with the paths of their pages. */
export const LOCALES = { be: "/", ru: "/ru", en: "/en" } as const;

/** Language of the website. */
export type Locale = keyof typeof LOCALES;

/** Checks that the website is translated into a language. */
function isLocale(language: string): language is Locale {
  return language in LOCALES;
}

/**
 * Chooses the language of a page from the Accept-Language header.
 *
 * - takes the languages in the order of the header
 * - returns the first one that the website has
 * - returns English if there is none
 */
export function pickLocale(header: string | null): Locale {
  const languages = (header ?? "")
    .split(",")
    .map((item) => item.trim().slice(0, 2).toLowerCase());
  return languages.find(isLocale) ?? "en";
}
