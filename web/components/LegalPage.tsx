/**
 * @see https://nextjs.org/docs/app/api-reference/functions/not-found
 */
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/PageFrame";
import { SiteHeader } from "@/components/SiteHeader";
import { findLegalDocument, legalPaths } from "@/lib/legal";
import type { Locale } from "@/lib/locales";

/** Styles of the links in a legal document. */
const LINKS =
  "[&_a]:border-b [&_a]:border-foreground/25 [&_a:hover]:border-brand-text";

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
      <SiteHeader locale={locale} paths={legalPaths(slug)} />
      <main className={`document w-full max-w-text flex-1 ${LINKS}`}>
        <h1>{document.title}</h1>
        {document.body}
      </main>
    </PageFrame>
  );
}
