/**
 * @see https://nextjs.org/docs/app/api-reference/functions/headers
 */
import { headers } from "next/headers";
import { apiUrl } from "@/lib/env";
import type { Account } from "@/lib/types";

/**
 * Returns the account of the visitor.
 *
 * - sends the cookies of the visitor to the Znichka API
 * - returns null if the visitor is not signed in
 * - throws an error if the API answers with another error
 */
export async function getAccount(): Promise<Account | null> {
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
}
