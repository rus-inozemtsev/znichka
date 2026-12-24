import { Dialog } from "@/components/Dialog";
import { installDialogId } from "@/lib/install";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Windows with the steps that install the application in Safari on a phone and on a Mac. */
export function InstallTips({ locale }: { locale: Locale }) {
  const { composer, install } = messages[locale];
  return (["phone", "mac"] as const).map((safari) => (
    <Dialog
      key={safari}
      id={installDialogId(safari)}
      title={install.title}
      closeLabel={composer.close}
    >
      {install[safari]}
    </Dialog>
  ));
}
