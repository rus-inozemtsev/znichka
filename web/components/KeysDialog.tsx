/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
 */
import { KeyName } from "@/components/KeyName";
import { KEYS_DIALOG_ID } from "@/lib/keys-dialog";
import type { ComposerMessages } from "@/lib/messages";
import { ACTION_BUTTON, KEY } from "@/lib/styles";

/** Window with the keys of the form. */
export function KeysDialog({ texts }: { texts: ComposerMessages }) {
  const rows: [string[], string][] = [
    [["⌘↩"], texts.create],
    [["⌘O"], texts.attachFiles],
    [["N", "⌃⌥N"], texts.another],
    [["?", "⌘/"], texts.keys],
    [["Esc"], texts.close],
  ];

  return (
    <dialog
      id={KEYS_DIALOG_ID}
      aria-label={texts.keys}
      className="m-auto w-[calc(100%-2rem)] max-w-dialog rounded-panel bg-background p-6 text-sm text-foreground shadow-xl backdrop:bg-foreground/30"
    >
      <h2 className="text-lg">{texts.keys}</h2>
      <dl className="mt-4 mb-7 grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-3">
        {rows.map(([keys, action]) => (
          <div key={action} className="contents">
            <dt className="flex gap-1.5">
              {keys.map((key) => (
                <kbd key={key} className={KEY}>
                  <KeyName keys={key} />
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
