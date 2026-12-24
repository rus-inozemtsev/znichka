/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
 */
"use client";

import { useEffect, useRef } from "react";
import type { Messages } from "@/lib/messages";
import { ACTION_BUTTON, KEY } from "@/lib/styles";
import { useKeys } from "@/lib/use-keys";

/** Properties of the list of keys. */
interface KeysDialogProps {
  texts: Messages["composer"];
  onClose: () => void;
}

/** Window with the keys of the form. */
export function KeysDialog({ texts, onClose }: KeysDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const format = useKeys();

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const rows: [string[], string][] = [
    [["⌘↩"], texts.create],
    [["⌘O"], texts.attachFiles],
    [["N", "⌃⌥N"], texts.another],
    [["?", "⌘/"], texts.keys],
    [["Esc"], texts.close],
  ];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label={texts.keys}
      className="on-page m-auto w-[calc(100%-2rem)] max-w-dialog rounded-panel bg-background p-6 text-sm text-foreground shadow-xl backdrop:bg-foreground/30"
    >
      <h2 className="text-lg">{texts.keys}</h2>
      <dl className="mt-4 mb-7 grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-3">
        {rows.map(([keys, action]) => (
          <div key={action} className="contents">
            <dt className="flex gap-1.5">
              {keys.map((key) => (
                <kbd key={key} className={KEY}>
                  {format(key)}
                </kbd>
              ))}
            </dt>
            <dd>{action}</dd>
          </div>
        ))}
      </dl>
      <form method="dialog">
        <button type="submit" className={ACTION_BUTTON}>
          {texts.close}
        </button>
      </form>
    </dialog>
  );
}
