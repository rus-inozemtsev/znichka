/**
 * @see https://nextjs.org/docs/app/api-reference/functions/headers
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */
import type { Metadata } from "next";
import { headers } from "next/headers";
import { Brand } from "@/components/Brand";
import { Reader } from "@/components/Reader";
import { LOCALES, pickLocale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Returns the language of the recipient. */
async function getLocale() {
  return pickLocale((await headers()).get("accept-language"));
}

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = messages[await getLocale()].reader;
  return {
    title,
    description,
    robots: { index: false },
    openGraph: { type: "website", siteName: "Znichka", title, description },
  };
}

/** Page on which a recipient opens a note. */
export default async function Page() {
  const locale = await getLocale();
  return (
    <div lang={locale} className="mx-auto w-full max-w-3xl px-6 py-6">
      <header>
        <a href={LOCALES[locale]}>
          <Brand />
        </a>
      </header>
      <main className="mt-14 flex flex-col items-start gap-5">
        <Reader locale={locale} />
      </main>
    </div>
  );
}
