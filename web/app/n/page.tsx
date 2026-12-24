/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */
import type { Metadata } from "next";
import { Brand } from "@/components/Brand";
import { PageHeader } from "@/components/PageHeader";
import { PageFrame } from "@/components/PageFrame";
import { Reader } from "@/components/Reader";
import { LOCALES } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { getVisitorLocale } from "@/lib/visitor-locale";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = messages[await getVisitorLocale()].reader;
  return {
    title,
    description,
    robots: { index: false },
    openGraph: { type: "website", siteName: "Znichka", title, description },
  };
}

/** Page on which a recipient opens a note. */
export default async function Page() {
  const locale = await getVisitorLocale();
  return (
    <PageFrame locale={locale} isNewTab>
      <PageHeader
        brand={<Brand locale={locale} href={LOCALES[locale]} isNewTab />}
      />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4">
        <Reader locale={locale} />
      </main>
    </PageFrame>
  );
}
