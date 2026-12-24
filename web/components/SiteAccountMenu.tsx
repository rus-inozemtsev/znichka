"use client";

import { useState } from "react";
import { AccountMenu } from "@/components/AccountMenu";
import { KeysDialog } from "@/components/KeysDialog";
import { signOut } from "@/lib/api";
import type { Locale, LocalePaths } from "@/lib/locales";
import { messages } from "@/lib/messages";
import type { Account } from "@/lib/types";

/** Properties of the menu. */
interface SiteAccountMenuProps {
  locale: Locale;
  account: Account;
  accountUrl: string;
  /** Paths of the current page in each language. */
  paths: LocalePaths;
}

/** Account menu of a page without the form of a note. */
export function SiteAccountMenu(props: SiteAccountMenuProps) {
  const [hasKeys, setHasKeys] = useState(false);
  return (
    <>
      <AccountMenu
        {...props}
        onShowKeys={() => setHasKeys(true)}
        onSignOut={() => void signOut().catch(console.error)}
      />
      {hasKeys && (
        <KeysDialog
          texts={messages[props.locale].composer}
          onClose={() => setHasKeys(false)}
        />
      )}
    </>
  );
}
