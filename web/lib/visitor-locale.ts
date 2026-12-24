/**
 * @see https://nextjs.org/docs/app/api-reference/functions/cookies
 * @see https://nextjs.org/docs/app/api-reference/functions/headers
 */
import { cookies, headers } from "next/headers";
import { LANGUAGE_COOKIE } from "@/lib/language";
import { isLocale, type Locale, pickLocale } from "@/lib/locales";
import { getAccount } from "@/lib/session";

/** Returns the language that the visitor has chosen, or the one that the browser asks for. */
export async function getVisitorLocale(): Promise<Locale> {
  const language = (await cookies()).get(LANGUAGE_COOKIE)?.value ?? "";
  return isLocale(language)
    ? language
    : pickLocale((await headers()).get("accept-language"));
}

/** Returns the language of the application: the one of the account, or the one of the visitor. */
export async function getAppLocale(): Promise<Locale> {
  const language = (await getAccount())?.language ?? "";
  return isLocale(language) ? language : getVisitorLocale();
}
