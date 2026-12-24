import { PageFrame } from "@/components/PageFrame";
import { SiteHeader } from "@/components/SiteHeader";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { BRAND_LINK } from "@/lib/styles";

/** Message that there is no such page, with a link to the home page. */
export function NotFoundPage({ locale }: { locale: Locale }) {
  const { notFound, home } = messages[locale];
  return (
    <PageFrame locale={locale}>
      <SiteHeader locale={locale} />
      <main className="flex flex-1 flex-col items-start gap-6">
        <title>{`${notFound} — Znichka`}</title>
        <h1 className="text-3xl sm:text-4xl">{notFound}</h1>
        <a href={LOCALES[locale]} className={BRAND_LINK}>
          {home}
        </a>
      </main>
    </PageFrame>
  );
}
