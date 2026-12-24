/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
 */
"use client";

import { useState } from "react";
import { send } from "@/lib/api";
import { SIGNED_IN_KEY } from "@/lib/document-marks";
import { MENU_ITEM } from "@/lib/styles";

/** Properties of the button. */
interface SignOutButtonProps {
  label: string;
  failedLabel: string;
  /** Path of the landing page that opens after the sign-out. */
  homePath: string;
}

/** Button that ends the session, or shows that it did not work. */
export function SignOutButton({
  label,
  failedLabel,
  homePath,
}: SignOutButtonProps) {
  const [hasFailed, setHasFailed] = useState(false);

  const signOut = async () => {
    try {
      await send("POST", "/api/sign-out");
      localStorage.removeItem(SIGNED_IN_KEY);
      window.location.assign(homePath);
    } catch {
      setHasFailed(true);
    }
  };

  return (
    <button type="button" onClick={signOut} className={MENU_ITEM}>
      <span role="status">{hasFailed ? failedLabel : label}</span>
    </button>
  );
}
