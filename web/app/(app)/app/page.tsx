/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */
import type { Metadata } from "next";
import { NewNote } from "@/components/NewNote";
import { messages } from "@/lib/messages";
import { getVisitorLocale } from "@/lib/visitor-locale";

export async function generateMetadata(): Promise<Metadata> {
  const { composer } = messages[await getVisitorLocale()];
  return { title: `${composer.heading} — Znichka` };
}

/** Form of a new note. */
export default async function Page() {
  return <NewNote locale={await getVisitorLocale()} />;
}
