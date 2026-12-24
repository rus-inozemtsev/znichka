/**
 * @see https://nextjs.org/docs/app/api-reference/directives/use-server
 * @see https://nextjs.org/docs/app/api-reference/functions/cookies#setting-a-cookie
 */
"use server";

import { cookies } from "next/headers";
import { languageCookie } from "@/lib/language";
import { isLocale } from "@/lib/locales";
import { saveAccountLanguage } from "@/lib/session";

/**
 * Changes the language of the application.
 *
 * - takes the language of the pressed button
 * - saves it in the account and in the cookie
 * - renders the current page again
 */
export async function setLanguage(form: FormData): Promise<void> {
  const language = String(form.get("language"));
  if (isLocale(language)) {
    await saveAccountLanguage(language);
    (await cookies()).set(languageCookie(language));
  }
}
