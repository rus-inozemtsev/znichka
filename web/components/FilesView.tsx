/**
 * @see https://react.dev/reference/react/useState
 */

import { useState } from "react";
import { FileRow } from "@/components/FileRow";
import type { NoteFile } from "@/lib/crypto";
import { formatSize, saveArchive, saveFile } from "@/lib/files";
import type { Locale } from "@/lib/locales";
import type { ReaderMessages } from "@/lib/messages";
import { PANEL, PANEL_BAR, ACTION_BUTTON, QUIET_BUTTON } from "@/lib/styles";
import { useLeaveWarning } from "@/lib/use-leave-warning";

/** Properties of the files. */
interface FilesViewProps {
  files: NoteFile[];
  locale: Locale;
  texts: ReaderMessages;
}

/** Files of an opened note. The browser asks before the page is closed until all files are saved. */
export function FilesView({ files, locale, texts }: FilesViewProps) {
  const [saved, setSaved] = useState<NoteFile[]>([]);
  const isSaved = files.every((file) => saved.includes(file));
  const isSingle = files.length === 1;

  useLeaveWarning(!isSaved);

  const saveOne = (file: NoteFile) => {
    saveFile(file);
    setSaved((previous) => [...previous, file]);
  };

  const saveAll = async () => {
    if (files.length === 1) {
      saveOne(files[0]);
      return;
    }
    await saveArchive(files);
    setSaved(files);
  };

  return (
    <section className={`border-line ${PANEL}`}>
      <ul className="divide-y divide-line">
        {files.map((file, index) => (
          <FileRow
            key={`${index} ${file.name}`}
            name={file.name}
            details={
              formatSize(file.content.size, locale) +
              (saved.includes(file) ? ` · ${texts.saved}` : "")
            }
          >
            {!isSingle && (
              <button
                type="button"
                aria-label={`${texts.save}: ${file.name}`}
                onClick={() => saveOne(file)}
                className={QUIET_BUTTON}
              >
                {texts.save}
              </button>
            )}
          </FileRow>
        ))}
      </ul>
      <div className={PANEL_BAR}>
        <button
          type="button"
          autoFocus
          onClick={saveAll}
          className={ACTION_BUTTON}
        >
          {isSingle ? texts.saveFile : texts.saveAll}
        </button>
      </div>
    </section>
  );
}
