/**
 * @see https://nextjs.org/docs/app/api-reference/directives/use-server
 * @see https://nextjs.org/docs/app/api-reference/functions/cookies#setting-a-cookie
 */
"use server";

import { cookies } from "next/headers";
import { languageCookie } from "@/lib/language";
import { isLocale } from "@/lib/locales";

/**
 * Changes the language of the pages without a language in the address.
 *
 * - takes the language of the pressed button
 * - saves it in the cookie
 * - renders the current page again
 */
export async function setLanguage(form: FormData): Promise<void> {
  const language = String(form.get("language"));
  if (isLocale(language)) {
    (await cookies()).set(languageCookie(language));
  }
}
