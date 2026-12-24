import { Brand } from "@/components/Brand";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PageHeader } from "@/components/PageHeader";
import { SiteAccountMenu } from "@/components/SiteAccountMenu";
import { DOCS_URLS } from "@/lib/docs";
import { accountUrl, authPageUrl } from "@/lib/env";
import { LOCALES, type Locale, type LocalePaths } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { findAccount } from "@/lib/session";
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
 * - shows the brand
 * - shows the account menu to a signed-in visitor
 * - shows the documentation, the languages and the sign-in to the other visitors
 */
export async function SiteHeader({ locale, paths = LOCALES }: SiteHeaderProps) {
  const account = await findAccount();
  const { docs, languages, signIn } = messages[locale];
  return (
    <PageHeader brand={<Brand locale={locale} href={LOCALES[locale]} />}>
      {account ? (
        <SiteAccountMenu
          locale={locale}
          account={account}
          accountUrl={accountUrl(locale)}
          paths={paths}
        />
      ) : (
        <>
          <a
            href={DOCS_URLS[locale]}
            className={`hidden sm:inline ${BRAND_LINK}`}
          >
            {docs}
          </a>
          <LanguageSwitcher current={locale} label={languages} paths={paths} />
          <a href={authPageUrl("/sign-in", locale)} className={BRAND_LINK}>
            {signIn}
          </a>
        </>
      )}
    </PageHeader>
  );
}
