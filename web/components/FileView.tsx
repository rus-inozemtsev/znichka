/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event
 */
"use client";

import { useEffect, useState } from "react";
import type { NoteFile } from "@/lib/crypto";
import { formatSize, saveFile } from "@/lib/files";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { PRIMARY_BUTTON } from "@/lib/styles";

/** File of an opened note. The browser asks before the page is closed until the file is saved. */
export function FileView({ file, locale }: { file: NoteFile; locale: Locale }) {
  const { reader: texts } = messages[locale];
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (isSaved) {
      return;
    }
    const ask = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [isSaved]);

  return (
    <section className="flex w-full flex-col items-start gap-3 rounded-lg border border-line px-4 py-3">
      <p className="wrap-anywhere">
        {file.name}{" "}
        <span className="text-base text-muted">
          {formatSize(file.content.size, locale)}
        </span>
      </p>
      <button
        type="button"
        autoFocus
        onClick={() => {
          saveFile(file);
          setIsSaved(true);
        }}
        className={PRIMARY_BUTTON}
      >
        {texts.saveFile}
      </button>
      <p className="text-base">{texts.saveFileHint}</p>
    </section>
  );
}
