/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Brand } from "@/components/Brand";
import { NewNote } from "@/components/NewNote";
import { PageHeader } from "@/components/PageHeader";
import { isLocale, LOCALES } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Properties of the page. */
interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale)
    ? { title: `${messages[locale].composer.heading} — Znichka` }
    : {};
}

/** Form of a new note without user data. The service worker opens it when the server is not available. */
export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  return (
    <NewNote
      locale={locale}
      header={
        <PageHeader
          brand={<Brand locale={locale} href={LOCALES[locale]} isNewTab />}
        />
      }
    />
  );
}
