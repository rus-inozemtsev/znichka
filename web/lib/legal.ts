import type { ReactNode } from "react";
import { privacyBe } from "@/content/legal/privacy.be";
import { privacyEn } from "@/content/legal/privacy.en";
import { privacyRu } from "@/content/legal/privacy.ru";
import { termsBe } from "@/content/legal/terms.be";
import { termsEn } from "@/content/legal/terms.en";
import { termsRu } from "@/content/legal/terms.ru";
import { type Locale, type LocalePaths, localePaths } from "@/lib/locales";

/** Legal document in one language. */
export interface LegalDocument {
  title: string;
  description: string;
  body: ReactNode;
}

/** Legal documents in each language by the last part of their address. */
const DOCUMENTS: Record<Locale, Record<string, LegalDocument>> = {
  en: { privacy: privacyEn, terms: termsEn },
  be: { privacy: privacyBe, terms: termsBe },
  ru: { privacy: privacyRu, terms: termsRu },
};

/** Builds the paths of a legal document in each language. */
export function legalPaths(slug: string): LocalePaths {
  return localePaths(`/legal/${slug}`);
}

/** Finds a legal document by its language and the last part of its address. */
export function findLegalDocument(
  locale: Locale,
  slug: string,
): LegalDocument | undefined {
  const documents = DOCUMENTS[locale];
  return Object.hasOwn(documents, slug) ? documents[slug] : undefined;
}

/** Returns the titles and the paths of all legal documents in one language. */
export function legalLinks(locale: Locale) {
  return Object.entries(DOCUMENTS[locale]).map(([slug, { title }]) => ({
    title,
    path: legalPaths(slug)[locale],
  }));
}

/** Returns the last parts of the addresses of all legal documents. */
export function legalSlugs(): { slug: string }[] {
  return Object.keys(DOCUMENTS.en).map((slug) => ({ slug }));
}
