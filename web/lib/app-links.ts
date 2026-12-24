import type { Locale } from "@/lib/locales";

/** Path of the application. */
export const APP_PATH = "/app";

/** Returns the link to the application from a page in one language. */
export function appLink(locale: Locale): string {
  return `${APP_PATH}?lang=${locale}`;
}

/** Returns the link that opens the application or the registration from a page in one language. */
export function startLink(locale: Locale): string {
  return `${APP_PATH}/start?lang=${locale}`;
}
