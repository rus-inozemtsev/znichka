/**
 * @see https://nextjs.org/docs/app/api-reference/functions/not-found
 */
import { notFound } from "next/navigation";
import { Brand } from "@/components/Brand";
import { PageHeader } from "@/components/PageHeader";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PageFrame } from "@/components/PageFrame";
import { findLegalDocument, legalPaths } from "@/lib/legal";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Styles of the text of a legal document. */
const TEXT =
  "[&_a]:border-b [&_a]:border-foreground/25 [&_a:hover]:border-foreground [&_h2]:mt-10 [&_h2]:text-2xl [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6";

/**
 * Legal page in one language.
 *
 * - finds the document by the last part of the address
 * - shows the "not found" page if there is no such document
 * - shows the title and the text
 */
export function LegalPage({ locale, slug }: { locale: Locale; slug: string }) {
  const document = findLegalDocument(locale, slug);
  if (!document) {
    notFound();
  }
  return (
    <PageFrame locale={locale}>
      <PageHeader brand={<Brand locale={locale} href={LOCALES[locale]} />}>
        <LanguageSwitcher
          current={locale}
          label={messages[locale].languages}
          paths={legalPaths(slug)}
        />
      </PageHeader>
      <main
        className={`mx-auto w-full max-w-2xl flex-1 leading-relaxed ${TEXT}`}
      >
        <h1 className="text-4xl">{document.title}</h1>
        {document.body}
      </main>
    </PageFrame>
  );
}
