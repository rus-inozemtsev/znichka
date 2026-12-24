import { Dialog } from "@/components/Dialog";
import { KeyName } from "@/components/KeyName";
import { KEYS_DIALOG_ID } from "@/lib/keys-dialog";
import type { ComposerMessages } from "@/lib/messages";
import { KEY } from "@/lib/styles";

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
    <Dialog
      id={KEYS_DIALOG_ID}
      title={texts.keys}
      closeLabel={texts.close}
      isWide
    >
      <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-3">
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
    </Dialog>
  );
}
