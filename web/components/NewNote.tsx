import { AppHeader } from "@/components/AppHeader";
import { Composer } from "@/components/Composer";
import { InstallTips } from "@/components/InstallTips";
import { KeysDialog } from "@/components/KeysDialog";
import { PageFrame } from "@/components/PageFrame";
import { UpdateNotice } from "@/components/UpdateNotice";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Screen of the application with the form of a new note. */
export function NewNote({ locale }: { locale: Locale }) {
  const { composer, copy, install } = messages[locale];
  return (
    <PageFrame locale={locale} isNewTab>
      <AppHeader locale={locale} />
      <main className="mx-auto flex w-full max-w-text flex-1 flex-col gap-4">
        <Composer locale={locale} texts={composer} copyTexts={copy} />
      </main>
      <InstallTips locale={locale} />
      <KeysDialog texts={composer} />
      <UpdateNotice
        locale={locale}
        text={install.newVersion}
        action={install.update}
      />
    </PageFrame>
  );
}
