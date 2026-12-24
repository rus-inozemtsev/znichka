/**
 * @see https://react.dev/reference/react/useState
 * @see https://react.dev/reference/react-dom/client/hydrateRoot
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { NoteForm } from "@/components/NoteForm";
import { NoteLink } from "@/components/NoteLink";
import { ApiError, send } from "@/lib/api";
import { sealNote } from "@/lib/crypto";
import { errorText } from "@/lib/error-text";
import { canAttach, hasFolder } from "@/lib/files";
import type { Locale } from "@/lib/locales";
import type { ComposerMessages, Messages } from "@/lib/messages";
import { useComposerKeys } from "@/lib/use-composer-keys";
import { useFileDrop } from "@/lib/use-file-drop";
import { useLeaveWarning } from "@/lib/use-leave-warning";
import { useOnline } from "@/lib/use-online";

/** Properties of the composer. */
interface ComposerProps {
  locale: Locale;
  texts: ComposerMessages;
  copyTexts: Messages["copy"];
}

/** Form that encrypts a note and shows its link. */
export function Composer({ locale, texts, copyTexts }: ComposerProps) {
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const noteInput = useRef<HTMLTextAreaElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const isOnline = useOnline();
  const isEmpty = !text.trim() && files.length === 0;

  /** Takes the text and the files that were entered before the scripts of the page started. */
  useEffect(() => {
    setText(noteInput.current?.value ?? "");
    setFiles(Array.from(fileInput.current?.files ?? []));
  }, []);

  /** Attaches files, or shows an error if there are too many or they are too large. */
  const attach = (added: File[]) => {
    const next = [...files, ...added];
    const fits = canAttach(next);
    setError(fits ? "" : texts.filesTooLarge);
    if (fits) {
      setFiles(next);
      noteInput.current?.focus();
    }
  };

  /** Attaches pasted or dropped files, or shows an error if there is a folder. */
  const attachFrom = (data: DataTransfer) => {
    if (hasFolder(data)) {
      setError(texts.folder);
    } else {
      attach(Array.from(data.files));
    }
  };

  /** Removes an attached file and returns the focus to the text. */
  const remove = (file: File) => {
    setError("");
    setFiles(files.filter((item) => item !== file));
    noteInput.current?.focus();
  };

  const canDrop = !link && !isPending;
  const isDragging =
    useFileDrop((data) => {
      if (canDrop) {
        attachFrom(data);
      }
    }) && canDrop;

  /** Encrypts and sends the note, then shows its link or an error. */
  const create = async () => {
    if (isPending || isEmpty) {
      return;
    }
    setError("");
    setIsPending(true);
    try {
      const { form, secret } = await sealNote(text, files);
      await send("POST", "/api/notes", form);
      setText("");
      setFiles([]);
      setLink(`${window.location.origin}/n#${secret}`);
    } catch (cause) {
      setError(errorText(texts, cause instanceof ApiError ? cause.code : ""));
    }
    setIsPending(false);
  };

  /** Opens an empty form, or returns the focus to the current one. */
  const startNote = () => {
    setLink("");
    noteInput.current?.focus();
  };

  useComposerKeys({
    create: link ? undefined : create,
    chooseFiles: link ? undefined : () => fileInput.current?.click(),
    startNote,
  });
  useLeaveWarning(!isEmpty);

  return (
    <>
      {isDragging && (
        <p className="pointer-events-none fixed inset-4 z-40 flex items-center justify-center rounded-2xl border-2 border-dashed border-foreground bg-background/90 text-center text-2xl font-semibold">
          {texts.dropFiles}
        </p>
      )}
      {link ? (
        <NoteLink
          link={link}
          texts={texts}
          copyTexts={copyTexts}
          onStart={startNote}
        />
      ) : (
        <NoteForm
          locale={locale}
          texts={texts}
          text={text}
          files={files}
          isDisabled={isPending || isEmpty}
          textRef={noteInput}
          fileRef={fileInput}
          onText={setText}
          onAdd={attach}
          onPaste={attachFrom}
          onRemove={remove}
          onCreate={create}
        />
      )}
      {isOnline ? (
        error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )
      ) : (
        <p role="status" className="text-sm">
          {texts.offline}
        </p>
      )}
    </>
  );
}
