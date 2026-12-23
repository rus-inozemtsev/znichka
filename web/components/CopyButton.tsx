/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText
 */
"use client";

import { useState } from "react";
import type { Messages } from "@/lib/messages";
import { PRIMARY_BUTTON } from "@/lib/styles";

/** Properties of the copy button. */
interface CopyButtonProps {
  text: string;
  label: string;
  texts: Messages["copy"];
  /** Moves the focus to the button when it appears. */
  hasFocus?: boolean;
}

/** Button that copies a text and shows whether it was copied. */
export function CopyButton({
  text,
  label,
  texts,
  hasFocus = true,
}: CopyButtonProps) {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(texts.copied);
    } catch {
      setStatus(texts.failed);
    }
  };

  return (
    <span className="inline-flex items-center gap-4">
      <button
        type="button"
        autoFocus={hasFocus}
        onClick={copy}
        className={PRIMARY_BUTTON}
      >
        {label}
      </button>
      <span role="status" className="text-base text-muted">
        {status}
      </span>
    </span>
  );
}
