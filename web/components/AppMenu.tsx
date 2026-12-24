/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API
 */
import { InstallItem } from "@/components/InstallItem";
import { LanguageButtons } from "@/components/LanguageButtons";
import { DOCS_URLS } from "@/lib/docs";
import { DOWNLOAD_URL } from "@/lib/download";
import { KEYS_DIALOG_ID } from "@/lib/keys-dialog";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { HEADER_LINK, TOUCH_AREA } from "@/lib/styles";

/** Identifier of the menu for its button. */
const MENU_ID = "app-menu";

/** Attributes of a button that opens the list of keys. */
const SHOW_KEYS = { command: "show-modal", commandfor: KEYS_DIALOG_ID };

/** Menu with the Mac app, the installation, the documentation, the landing page, the keys and the languages. */
export function AppMenu({ locale }: { locale: Locale }) {
  const {
    composer: texts,
    docs,
    download,
    install,
    languages,
  } = messages[locale];
  return (
    <>
      <button
        type="button"
        popoverTarget={MENU_ID}
        className={`${TOUCH_AREA} ${HEADER_LINK}`}
      >
        {texts.menu}
      </button>
      <div
        id={MENU_ID}
        popover="auto"
        className="ui-menu absolute inset-auto top-[calc(4.25rem+env(safe-area-inset-top))] right-[max(var(--spacing-gutter),calc((100%-var(--container-page))/2+var(--spacing-gutter)))] w-max min-w-48"
      >
        <a href={DOWNLOAD_URL} className="ui-menu-item sm:hidden">
          {download}
        </a>
        <InstallItem label={install.title} />
        <a href={DOCS_URLS[locale]} target="_blank" className="ui-menu-item">
          {docs}
        </a>
        <a href={LOCALES[locale]} target="_blank" className="ui-menu-item">
          {texts.about}
        </a>
        <button
          type="button"
          {...SHOW_KEYS}
          className="ui-menu-item justify-between pointer-coarse:hidden"
        >
          {texts.keys}
          <kbd className="ui-key">?</kbd>
        </button>
        <div className="mt-1.5 border-t border-line px-3 pt-3 pb-1.5">
          <LanguageButtons current={locale} label={languages} />
        </div>
      </div>
    </>
  );
}
