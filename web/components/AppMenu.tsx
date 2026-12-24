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
import { KEY, MENU_ITEM, TEXT_BUTTON } from "@/lib/styles";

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
      <button type="button" popoverTarget={MENU_ID} className={TEXT_BUTTON}>
        {texts.menu}
      </button>
      <div
        id={MENU_ID}
        popover="auto"
        className="absolute inset-auto top-[calc(4.25rem+env(safe-area-inset-top))] right-[max(var(--spacing-gutter),calc((100%-var(--container-page))/2+var(--spacing-gutter)))] w-max min-w-48 rounded-panel border border-line bg-background p-1.5 text-base text-foreground shadow-lg"
      >
        <a href={DOWNLOAD_URL} className={`sm:hidden ${MENU_ITEM}`}>
          {download}
        </a>
        <InstallItem label={install.title} />
        <a href={DOCS_URLS[locale]} target="_blank" className={MENU_ITEM}>
          {docs}
        </a>
        <a href={LOCALES[locale]} target="_blank" className={MENU_ITEM}>
          {texts.about}
        </a>
        <button
          type="button"
          {...SHOW_KEYS}
          className={`flex justify-between gap-4 pointer-coarse:hidden ${MENU_ITEM}`}
        >
          {texts.keys}
          <kbd className={KEY}>?</kbd>
        </button>
        <div className="mt-1.5 border-t border-line px-3 pt-3 pb-1.5">
          <LanguageButtons current={locale} label={languages} />
        </div>
      </div>
    </>
  );
}
