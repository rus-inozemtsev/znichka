/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
 */
import type { ReactNode } from "react";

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
      className={isWide ? "ui-dialog ui-dialog-wide" : "ui-dialog"}
    >
      <h2 className="ui-dialog-title">{title}</h2>
      {children}
      <form method="dialog" className="ui-dialog-buttons">
        <button type="submit" className="ui-button ui-button-primary">
          {closeLabel}
        </button>
      </form>
    </dialog>
  );
}
