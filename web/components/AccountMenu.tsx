/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
 * @see https://react.dev/reference/react/useEffect
 */
"use client";

import { useEffect, useRef } from "react";
import { DOWNLOAD_URL } from "@/lib/download";
import type { Messages } from "@/lib/messages";
import { TEXT_BUTTON } from "@/lib/styles";
import type { Account } from "@/lib/types";

/** Styles of a menu item. */
const ITEM =
  "w-full rounded-lg px-3 py-2 text-left outline-none hover:bg-hover focus-visible:bg-hover";

/** Properties of the account menu. */
interface AccountMenuProps {
  account: Account;
  accountUrl: string;
  texts: Messages["composer"];
  downloadLabel: string;
  aboutUrl: string;
  onSignOut: () => void;
}

/** Name of the signed-in user that opens a menu with the account page, the Mac app, the page about the product and the sign-out. */
export function AccountMenu({
  account,
  accountUrl,
  texts,
  downloadLabel,
  aboutUrl,
  onSignOut,
}: AccountMenuProps) {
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
      <div className="absolute right-0 z-10 mt-2 w-max min-w-40 rounded-xl border border-line bg-background p-1.5 shadow-lg">
        <a href={accountUrl} className={`block ${ITEM}`}>
          {texts.account}
        </a>
        <a href={DOWNLOAD_URL} className={`hidden sm:block ${ITEM}`}>
          {downloadLabel}
        </a>
        <a href={aboutUrl} target="_blank" className={`block ${ITEM}`}>
          {texts.about}
        </a>
        <button type="button" onClick={onSignOut} className={`block ${ITEM}`}>
          {texts.signOut}
        </button>
      </div>
    </details>
  );
}
