/**
 * @see https://nextjs.org/docs/app/api-reference/functions/cookies
 * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
 */
import { publicUrl } from "@/lib/env";
import type { Locale } from "@/lib/locales";

/** Name of the cookie with the language that all products share. */
export const LANGUAGE_COOKIE = "language";

/** Parameter of the address with the language of the landing page. */
export const LANGUAGE_PARAMETER = "lang";

/** Lifetime of the cookie, in seconds. */
const MAX_AGE = 60 * 60 * 24 * 365;

/**
 * Builds the cookie with a language.
 *
 * - shares the cookie with the other products if the website is on a subdomain
 * - requires a secure connection if the website uses one
 */
export function languageCookie(locale: Locale) {
  const { hostname, protocol } = publicUrl();
  const [, ...parent] = hostname.split(".");
  return {
    name: LANGUAGE_COOKIE,
    value: locale,
    domain: parent.length > 1 ? parent.join(".") : undefined,
    maxAge: MAX_AGE,
    path: "/",
    sameSite: "lax" as const,
    secure: protocol === "https:",
  };
}
