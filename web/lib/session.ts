/**
 * @see https://nextjs.org/docs/app/api-reference/functions/headers
 * @see https://nextjs.org/docs/app/api-reference/functions/unstable_rethrow
 * @see https://react.dev/reference/react/cache
 */
import { headers } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import { cache } from "react";
import { apiUrl } from "@/lib/env";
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

/** Returns the account of the visitor, or null if the API does not answer. */
export async function findAccount(): Promise<Account | null> {
  try {
    return await getAccount();
  } catch (error) {
    unstable_rethrow(error);
    console.error(error);
    return null;
  }
}
