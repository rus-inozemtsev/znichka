/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API
 */
import { InstallItem } from "@/components/InstallItem";
import { LanguageButtons } from "@/components/LanguageButtons";
import { SignOutButton } from "@/components/SignOutButton";
import { DOCS_URLS } from "@/lib/docs";
import { DOWNLOAD_URL } from "@/lib/download";
import { accountUrl } from "@/lib/env";
import { KEYS_DIALOG_ID } from "@/lib/keys-dialog";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { KEY, MENU_ITEM, TEXT_BUTTON } from "@/lib/styles";
import type { Account } from "@/lib/types";

/** Identifier of the menu for its button. */
const MENU_ID = "account-menu";

/** Attributes of a button that opens the list of keys. */
const SHOW_KEYS = { command: "show-modal", commandfor: KEYS_DIALOG_ID };

/** Properties of the account menu. */
interface AccountMenuProps {
  locale: Locale;
  account: Account;
}

/** Name of the signed-in user that opens a menu with the account page, the Mac app, the installation, the documentation, the landing page, the keys, the languages and the sign-out. */
export function AccountMenu({ locale, account }: AccountMenuProps) {
  const { composer: texts, docs, download, install } = messages[locale];
  return (
    <>
      <button
        type="button"
        popoverTarget={MENU_ID}
        className={`max-w-28 truncate sm:max-w-48 ${TEXT_BUTTON}`}
      >
        {account.name?.trim() || account.email || texts.account}
      </button>
      <div
        id={MENU_ID}
        popover="auto"
        className="absolute inset-auto top-[calc(4.25rem+env(safe-area-inset-top))] right-[max(var(--spacing-gutter),calc((100%-var(--container-page))/2+var(--spacing-gutter)))] w-max min-w-48 rounded-panel border border-line bg-background p-1.5 text-base text-foreground shadow-lg"
      >
        <a href={accountUrl(locale)} className={MENU_ITEM}>
          {texts.account}
        </a>
        <a href={DOWNLOAD_URL} className={MENU_ITEM}>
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
        <div className="my-1.5 border-y border-line px-3 py-2">
          <LanguageButtons current={locale} />
        </div>
        <SignOutButton
          label={texts.signOut}
          failedLabel={texts.failed}
          homePath={LOCALES[locale]}
        />
      </div>
    </>
  );
}
