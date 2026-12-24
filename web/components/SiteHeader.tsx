import { Brand } from "@/components/Brand";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PageHeader } from "@/components/PageHeader";
import { appLink } from "@/lib/app-links";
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

/**
 * Header of the landing page, of the legal pages and of the "not found" page.
 *
 * - shows the brand, the documentation and the languages
 * - shows the sign-in until the visitor opens the application
 */
export function SiteHeader({ locale, paths = LOCALES }: SiteHeaderProps) {
  const { docs, languages, signIn } = messages[locale];
  return (
    <PageHeader brand={<Brand locale={locale} href={LOCALES[locale]} />}>
      <a href={DOCS_URLS[locale]} className={`hidden sm:inline ${BRAND_LINK}`}>
        {docs}
      </a>
      <LanguageSwitcher current={locale} label={languages} paths={paths} />
      <a href={appLink(locale)} className={`signed-in:hidden ${BRAND_LINK}`}>
        {signIn}
      </a>
    </PageHeader>
  );
}
