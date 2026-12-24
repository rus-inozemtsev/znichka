import { CopyButton } from "@/components/CopyButton";
import { FilesView } from "@/components/FilesView";
import type { NoteFile } from "@/lib/crypto";
import type { Locale } from "@/lib/locales";
import type { Messages, ReaderMessages } from "@/lib/messages";
import { PANEL, PANEL_BAR } from "@/lib/styles";

/** Properties of the note. */
interface OpenedNoteProps {
  locale: Locale;
  text: string;
  files: NoteFile[];
  texts: ReaderMessages;
  copyTexts: Messages["copy"];
}

/** Returns the reminder to save the files. */
function filesHint(
  files: NoteFile[],
  texts: { saveFileHint: string; saveAllHint: string },
): string {
  return files.length === 1 ? texts.saveFileHint : texts.saveAllHint;
}

/** Text and files of an opened note. */
export function OpenedNote({
  locale,
  text,
  files,
  texts,
  copyTexts,
}: OpenedNoteProps) {
  const hasFiles = files.length > 0;
  return (
    <>
      <h1 className="mb-2 text-2xl">{texts.opened}</h1>
      {text && (
        <div className={`border-line ${PANEL}`}>
          <pre className="min-h-24 px-4 py-3 font-mono wrap-anywhere whitespace-pre-wrap">
            {text}
          </pre>
          <div className={PANEL_BAR}>
            <CopyButton
              text={text}
              label={texts.copyText}
              texts={copyTexts}
              isPrimary={!hasFiles}
              hasFocus={!hasFiles}
            />
          </div>
        </div>
      )}
      {hasFiles && <FilesView files={files} locale={locale} texts={texts} />}
      <p className="-mt-1 text-sm text-muted">
        {texts.openedHint} {hasFiles && filesHint(files, texts)}
      </p>
    </>
  );
}
