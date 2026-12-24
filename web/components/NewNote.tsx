import type { ReactNode } from "react";
import { Composer } from "@/components/Composer";
import { KeysDialog } from "@/components/KeysDialog";
import { PageFrame } from "@/components/PageFrame";
import { UpdateNotice } from "@/components/UpdateNotice";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Properties of the screen. */
interface NewNoteProps {
  locale: Locale;
  header: ReactNode;
}

/** Screen of the application with the form of a new note. */
export function NewNote({ locale, header }: NewNoteProps) {
  const { composer, copy, install } = messages[locale];
  return (
    <PageFrame locale={locale} isNewTab>
      {header}
      <main className="mx-auto flex w-full max-w-text flex-1 flex-col gap-4">
        <Composer locale={locale} texts={composer} copyTexts={copy} />
      </main>
      <KeysDialog texts={composer} />
      <UpdateNotice
        locale={locale}
        text={install.newVersion}
        action={install.update}
      />
    </PageFrame>
  );
}
