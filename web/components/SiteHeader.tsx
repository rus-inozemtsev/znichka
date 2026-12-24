/**
 * @see https://tailwindcss.com/docs/responsive-design
 */
import { Brand } from "@/components/Brand";
import { LanguageButtons } from "@/components/LanguageButtons";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { appLink } from "@/lib/app-links";
import { DOCS_URLS } from "@/lib/docs";
import { LOCALES, type Locale, type LocalePaths } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { SECTION_LINK, TOUCH_AREA } from "@/lib/styles";

/** Properties of the header. */
interface SiteHeaderProps {
  locale: Locale;
  /** Paths of the current page in each language. */
  paths?: LocalePaths;
  /** Keeps the page with a note: links open in a new tab and the language changes without a change of the address. */
  isNote?: boolean;
  /** Makes the button of the application the main one on a narrow screen. */
  hasMainButton?: boolean;
}

/**
 * Header of the pages outside the application.
 *
 * - shows the brand, the documentation, the languages and the button of the application
 * - puts the documentation and the languages in the second row on a narrow screen
 */
export function SiteHeader({
  locale,
  paths = LOCALES,
  isNote = false,
  hasMainButton = false,
}: SiteHeaderProps) {
  const { docs, languages, openApp, openAppShort } = messages[locale];
  const target = isNote ? "_blank" : undefined;
  return (
    <header className="flex flex-wrap items-center gap-y-4">
      <Brand locale={locale} href={LOCALES[locale]} isNewTab={isNote} />
      <a
        href={appLink(locale)}
        target={target}
        className={`ui-button ui-page-size ml-auto max-xs:px-3 md:hidden ${hasMainButton ? "ui-button-brand" : "ui-button-secondary"}`}
      >
        {openAppShort}
      </a>
      <div className="flex basis-full items-center justify-between text-base md:ml-8 md:grow md:basis-0">
        <a
          href={DOCS_URLS[locale]}
          target={target}
          className={`${TOUCH_AREA} ${SECTION_LINK}`}
        >
          {docs}
        </a>
        {isNote ? (
          <LanguageButtons current={locale} label={languages} isCompact />
        ) : (
          <LanguageSwitcher current={locale} label={languages} paths={paths} />
        )}
      </div>
      <a
        href={appLink(locale)}
        target={target}
        className="ui-button ui-button-secondary ui-page-size ml-6 hidden md:inline-flex"
      >
        {openApp}
      </a>
    </header>
  );
}
