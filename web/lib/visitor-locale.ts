/**
 * @see https://nextjs.org/docs/app/api-reference/functions/headers
 */
import { headers } from "next/headers";
import { type Locale, pickLocale } from "@/lib/locales";

/** Returns the language that the browser of the visitor asks for. */
export async function getVisitorLocale(): Promise<Locale> {
  return pickLocale((await headers()).get("accept-language"));
}
