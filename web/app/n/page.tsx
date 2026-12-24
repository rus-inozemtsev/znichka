/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */
import type { Metadata } from "next";
import { PageFrame } from "@/components/PageFrame";
import { Reader } from "@/components/Reader";
import { SiteHeader } from "@/components/SiteHeader";
import { publicUrl } from "@/lib/env";
import { messages } from "@/lib/messages";
import { socialImage } from "@/lib/social";
import { getVisitorLocale } from "@/lib/visitor-locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getVisitorLocale();
  const { title, description } = messages[locale].reader;
  return {
    metadataBase: publicUrl(),
    title: `${title} — Znichka`,
    description,
    robots: { index: false },
    openGraph: {
      type: "website",
      siteName: "Znichka",
      title,
      description,
      images: socialImage,
    },
  };
}

/** Page on which a recipient opens a note. */
export default async function Page() {
  const locale = await getVisitorLocale();
  const { reader, copy } = messages[locale];
  return (
    <PageFrame locale={locale} isNewTab>
      <SiteHeader locale={locale} isNote />
      <main className="mx-auto flex w-full max-w-text flex-1 flex-col gap-4">
        <Reader locale={locale} texts={reader} copyTexts={copy} />
      </main>
    </PageFrame>
  );
}
