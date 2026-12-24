/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 * @see https://nextjs.org/docs/app/api-reference/functions/connection
 */
import type { Metadata } from "next";
import { connection } from "next/server";
import { publicUrl } from "@/lib/env";
import { findLegalDocument, legalPaths } from "@/lib/legal";
import {
  DEFAULT_LOCALE,
  LOCALES,
  type Locale,
  type LocalePaths,
} from "@/lib/locales";
import { messages } from "@/lib/messages";
import { socialImage } from "@/lib/social";

/** Properties of a page for its metadata. */
interface PageInfo {
  title: string;
  description: string;
  paths: LocalePaths;
}

/**
 * Builds the metadata of a page in one language.
 *
 * - waits for a request to read the public address
 * - sets the canonical address and the addresses in the other languages
 * - fills the preview card
 */
async function pageMetadata(
  locale: Locale,
  { title, description, paths }: PageInfo,
): Promise<Metadata> {
  await connection();
  const url = paths[locale];
  return {
    metadataBase: publicUrl(),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...paths, "x-default": paths[DEFAULT_LOCALE] },
    },
    openGraph: {
      type: "website",
      siteName: "Znichka",
      url,
      title,
      description,
      images: socialImage(locale),
    },
    twitter: { card: "summary_large_image" },
  };
}

/** Builds the metadata of the home page in one language. */
export function homeMetadata(locale: Locale): Promise<Metadata> {
  const { title, description } = messages[locale];
  return pageMetadata(locale, { title, description, paths: LOCALES });
}

/**
 * Builds the metadata of a legal page in one language.
 *
 * - finds the document by the last part of the address
 * - returns empty metadata if there is no such document
 */
export async function legalMetadata(
  locale: Locale,
  slug: string,
): Promise<Metadata> {
  const document = findLegalDocument(locale, slug);
  if (!document) {
    return {};
  }
  return pageMetadata(locale, {
    title: `${document.title} — Znichka`,
    description: document.description,
    paths: legalPaths(slug),
  });
}
