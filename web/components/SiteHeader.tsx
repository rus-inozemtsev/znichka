import { Brand } from "@/components/Brand";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PageHeader } from "@/components/PageHeader";
import { DOCS_URLS } from "@/lib/docs";
import { LOCALES, type Locale, type LocalePaths } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { BRAND_LINK } from "@/lib/styles";

/** Properties of the header. */
interface SiteHeaderProps {
  locale: Locale;
  /** Paths of the current page in each language. */
  paths?: LocalePaths;
}

/** Header of the landing page, of the legal pages and of the "not found" page: the brand, the documentation and the languages. */
export function SiteHeader({ locale, paths = LOCALES }: SiteHeaderProps) {
  const { docs, languages } = messages[locale];
  return (
    <PageHeader brand={<Brand locale={locale} href={LOCALES[locale]} />}>
      <a
        href={DOCS_URLS[locale]}
        className={`hidden lowercase sm:inline ${BRAND_LINK}`}
      >
        {docs}
      </a>
      <LanguageSwitcher current={locale} label={languages} paths={paths} />
    </PageHeader>
  );
}
