/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText
 */
"use client";

import { useState } from "react";
import type { Messages } from "@/lib/messages";
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from "@/lib/styles";

/** Properties of the copy button. */
interface CopyButtonProps {
  text: string;
  label: string;
  texts: Messages["copy"];
  /** Shows the button as the main one of the page. */
  isPrimary?: boolean;
  /** Moves the focus to the button when it appears. */
  hasFocus?: boolean;
}

/** Button that copies a text and shows whether it was copied. */
export function CopyButton({
  text,
  label,
  texts,
  isPrimary = true,
  hasFocus = true,
}: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setHasFailed(false);
    } catch {
      setHasFailed(true);
    }
  };

  return (
    <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-2">
      <button
        type="button"
        autoFocus={hasFocus}
        onClick={copy}
        className={isPrimary ? PRIMARY_BUTTON : SECONDARY_BUTTON}
      >
        {isCopied ? `✓ ${texts.copied}` : label}
      </button>
      <span
        role="status"
        className={hasFailed ? "text-sm text-danger" : "sr-only"}
      >
        {hasFailed ? texts.failed : isCopied && texts.copied}
      </span>
    </span>
  );
}
