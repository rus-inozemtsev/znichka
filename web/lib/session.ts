/**
 * @see https://nextjs.org/docs/app/api-reference/functions/headers
 * @see https://react.dev/reference/react/cache
 */
import { headers } from "next/headers";
import { cache } from "react";
import { apiUrl, publicUrl } from "@/lib/env";
import type { Locale } from "@/lib/locales";
import type { Account } from "@/lib/types";

/**
 * Returns the account of the visitor.
 *
 * - sends the cookies of the visitor to the Znichka API
 * - returns null if the visitor is not signed in
 * - throws an error if the API answers with another error
 */
export const getAccount = cache(async (): Promise<Account | null> => {
  const cookie = (await headers()).get("cookie");
  if (!cookie) {
    return null;
  }
  const response = await fetch(apiUrl("/api/me"), {
    headers: { cookie },
    cache: "no-store",
  });
  if (response.status === 401) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Znichka API answered with status ${response.status}`);
  }
  return response.json();
});

/**
 * Saves the language in the account of the visitor.
 *
 * - does nothing if the visitor is not signed in
 * - throws an error if the API answers with another error
 */
export async function saveAccountLanguage(language: Locale): Promise<void> {
  const response = await fetch(apiUrl("/api/me"), {
    method: "PATCH",
    headers: {
      "content-type": "application/json",
      cookie: (await headers()).get("cookie") ?? "",
      origin: publicUrl().origin,
    },
    body: JSON.stringify({ language }),
  });
  if (!response.ok && response.status !== 401) {
    throw new Error(`Znichka API answered with status ${response.status}`);
  }
}
