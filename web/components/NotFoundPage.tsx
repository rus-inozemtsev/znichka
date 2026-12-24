import { Brand } from "@/components/Brand";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PageFrame } from "@/components/PageFrame";
import { PageHeader } from "@/components/PageHeader";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { TEXT_BUTTON } from "@/lib/styles";

/** Message that there is no such page, with a link to the home page. */
export function NotFoundPage({ locale }: { locale: Locale }) {
  const { languages, notFound, home } = messages[locale];
  return (
    <PageFrame locale={locale}>
      <PageHeader brand={<Brand locale={locale} href={LOCALES[locale]} />}>
        <LanguageSwitcher current={locale} label={languages} />
      </PageHeader>
      <main className="flex flex-1 flex-col items-start gap-6">
        <title>{`${notFound} — Znichka`}</title>
        <h1 className="text-4xl">{notFound}</h1>
        <a href={LOCALES[locale]} className={TEXT_BUTTON}>
          {home}
        </a>
      </main>
    </PageFrame>
  );
}
