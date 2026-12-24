/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
 * @see https://react.dev/reference/react/useEffect
 */
"use client";

import { useEffect, useRef } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ABOUT_PATHS } from "@/lib/about";
import { DOCS_URLS } from "@/lib/docs";
import { DOWNLOAD_URL } from "@/lib/download";
import { LOCALES, type Locale, type LocalePaths } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { KEY, TEXT_BUTTON } from "@/lib/styles";
import type { Account } from "@/lib/types";

/** Styles of a menu item. */
const ITEM =
  "w-full rounded-control px-3 py-1.5 text-left outline-none hover:bg-hover focus-visible:bg-hover";

/** Properties of the account menu. */
interface AccountMenuProps {
  locale: Locale;
  account: Account;
  accountUrl: string;
  /** Paths of the current page in each language. */
  paths?: LocalePaths;
  onShowKeys: () => void;
  onSignOut: () => void;
}

/** Name of the signed-in user that opens a menu with the account page, the Mac app, the documentation, the page about the product, the keys, the languages and the sign-out. */
export function AccountMenu({
  locale,
  account,
  accountUrl,
  paths = LOCALES,
  onShowKeys,
  onSignOut,
}: AccountMenuProps) {
  const { composer: texts, docs, download, languages } = messages[locale];
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (event: Event) => {
      const isInside =
        event.type === "pointerdown" &&
        ref.current?.contains(event.target as Node);
      const isOtherKey =
        event instanceof KeyboardEvent && event.key !== "Escape";
      if (ref.current && !isInside && !isOtherKey) {
        ref.current.open = false;
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={ref} className="relative">
      <summary
        className={`max-w-28 sm:max-w-48 cursor-pointer list-none truncate [&::-webkit-details-marker]:hidden ${TEXT_BUTTON}`}
      >
        {account.name?.trim() || account.email || texts.account}
      </summary>
      <div className="on-page absolute right-0 z-10 mt-2 w-max min-w-48 rounded-panel border border-line bg-background p-1.5 text-base shadow-lg">
        <a href={accountUrl} className={`block ${ITEM}`}>
          {texts.account}
        </a>
        <a href={DOWNLOAD_URL} className={`block ${ITEM}`}>
          {download}
        </a>
        <a href={DOCS_URLS[locale]} target="_blank" className={`block ${ITEM}`}>
          {docs}
        </a>
        <a
          href={ABOUT_PATHS[locale]}
          target="_blank"
          className={`block ${ITEM}`}
        >
          {texts.about}
        </a>
        <button
          type="button"
          onClick={() => {
            if (ref.current) {
              ref.current.open = false;
            }
            onShowKeys();
          }}
          className={`flex justify-between gap-4 ${ITEM}`}
        >
          {texts.keys}
          <kbd className={KEY}>?</kbd>
        </button>
        <div className="my-1.5 border-y border-line px-3 py-2">
          <LanguageSwitcher current={locale} label={languages} paths={paths} />
        </div>
        <button type="button" onClick={onSignOut} className={`block ${ITEM}`}>
          {texts.signOut}
        </button>
      </div>
    </details>
  );
}
