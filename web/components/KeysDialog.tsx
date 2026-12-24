import { Dialog } from "@/components/Dialog";
import { KeyName } from "@/components/KeyName";
import { KEYS_DIALOG_ID } from "@/lib/keys-dialog";
import type { ComposerMessages } from "@/lib/messages";

/** Window with the keys of the form. */
export function KeysDialog({ texts }: { texts: ComposerMessages }) {
  const rows: [string[], string][] = [
    [["N", "⌃⌥N"], texts.another],
    [["⌘↩"], texts.create],
    [["⌘O"], texts.attachFiles],
    [["Esc"], texts.close],
    [["?", "⌘/"], texts.keys],
  ];

  return (
    <Dialog
      id={KEYS_DIALOG_ID}
      title={texts.keys}
      closeLabel={texts.close}
      isWide
    >
      <dl className="ui-keys">
        {rows.map(([keys, action]) => (
          <div key={action}>
            <dt>
              {keys.map((key) => (
                <kbd key={key} className="ui-key">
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
