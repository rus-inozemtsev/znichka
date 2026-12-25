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
  /** Keeps the page with a note: links open in a new tab, the language changes without a change of the address and there is no button. */
  isNote?: boolean;
  /** Makes the button of the application the main one on a narrow screen. */
  hasMainButton?: boolean;
}

/**
 * Header of the pages outside the application.
 *
 * - shows the brand, the documentation, the languages and the button of the application
 * - leaves out the button on the page with a note
 * - takes two rows on a narrow screen
 */
export function SiteHeader({
  locale,
  paths = LOCALES,
  isNote = false,
  hasMainButton = false,
}: SiteHeaderProps) {
  const { docs, languages, openApp, openAppShort } = messages[locale];
  return (
    <header className="grid grid-cols-[1fr_auto] items-center gap-y-4 text-base md:flex">
      <Brand locale={locale} href={LOCALES[locale]} isNewTab={isNote} />
      {!isNote && (
        <a
          href={appLink(locale)}
          className={`ui-button ui-page-size justify-self-end max-xs:px-3 md:hidden ${hasMainButton ? "ui-button-brand" : "ui-button-secondary"}`}
        >
          {openAppShort}
        </a>
      )}
      <a
        href={DOCS_URLS[locale]}
        target={isNote ? "_blank" : undefined}
        className={`justify-self-start md:mr-auto md:ml-8 ${isNote ? "max-md:order-last" : ""} ${TOUCH_AREA} ${SECTION_LINK}`}
      >
        {docs}
      </a>
      {isNote ? (
        <LanguageButtons current={locale} label={languages} isCompact />
      ) : (
        <>
          <LanguageSwitcher current={locale} label={languages} paths={paths} />
          <a
            href={appLink(locale)}
            className="ui-button ui-button-secondary ui-page-size ml-6 hidden md:inline-flex"
          >
            {openApp}
          </a>
        </>
      )}
    </header>
  );
}
