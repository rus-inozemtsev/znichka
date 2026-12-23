/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event
 */
"use client";

import { useEffect, useState } from "react";
import type { NoteFile } from "@/lib/crypto";
import { formatSize, saveArchive, saveFile } from "@/lib/files";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { PRIMARY_BUTTON, TEXT_BUTTON } from "@/lib/styles";

/** Properties of the files. */
interface FilesViewProps {
  files: NoteFile[];
  locale: Locale;
}

/** Files of an opened note. The browser asks before the page is closed until all files are saved. */
export function FilesView({ files, locale }: FilesViewProps) {
  const { reader: texts } = messages[locale];
  const [saved, setSaved] = useState<NoteFile[]>([]);
  const isSaved = files.every((file) => saved.includes(file));
  const isSingle = files.length === 1;

  useEffect(() => {
    if (isSaved) {
      return;
    }
    const ask = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [isSaved]);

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
    <section className="flex w-full flex-col items-start gap-3 rounded-lg border border-line px-4 py-3">
      <button
        type="button"
        autoFocus
        onClick={saveAll}
        className={PRIMARY_BUTTON}
      >
        {isSingle ? texts.saveFile : texts.saveAll}
      </button>
      <ul className="w-full divide-y divide-line">
        {files.map((file, index) => (
          <li
            key={`${index} ${file.name}`}
            className="flex items-baseline gap-4 py-2"
          >
            <span className="min-w-0 flex-1 wrap-anywhere">
              {file.name}{" "}
              <span className="text-base text-muted">
                {formatSize(file.content.size, locale)}
                {saved.includes(file) && ` · ${texts.saved}`}
              </span>
            </span>
            {!isSingle && (
              <button
                type="button"
                aria-label={`${texts.save}: ${file.name}`}
                onClick={() => saveOne(file)}
                className={TEXT_BUTTON}
              >
                {texts.save}
              </button>
            )}
          </li>
        ))}
      </ul>
      <p className="text-base">
        {isSingle ? texts.saveFileHint : texts.saveAllHint}
      </p>
    </section>
  );
}
