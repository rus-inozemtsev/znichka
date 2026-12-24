/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
 */
import type { ReactNode } from "react";
import { ACTION_BUTTON } from "@/lib/styles";

/** Properties of the window. */
interface DialogProps {
  /** Identifier for the buttons that open the window. */
  id: string;
  title: string;
  closeLabel: string;
  /** Gives the window the width of a list of keys. */
  isWide?: boolean;
  children: ReactNode;
}

/** Window over the page with a title and a close button. */
export function Dialog({
  id,
  title,
  closeLabel,
  isWide = false,
  children,
}: DialogProps) {
  return (
    <dialog
      id={id}
      aria-label={title}
      className={`m-auto w-[calc(100%-2rem)] ${isWide ? "max-w-dialog-wide" : "max-w-dialog"} rounded-panel bg-background p-6 text-sm text-foreground shadow-xl backdrop:bg-foreground/30`}
    >
      <h2 className="text-lg">{title}</h2>
      <div className="mt-4 mb-7">{children}</div>
      <form method="dialog">
        <button type="submit" className={ACTION_BUTTON}>
          {closeLabel}
        </button>
      </form>
    </dialog>
  );
}
