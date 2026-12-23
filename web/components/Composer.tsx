/**
 * @see https://react.dev/reference/react/useState
 * @see https://developer.mozilla.org/en-US/docs/Web/API/ClipboardEvent/clipboardData
 * @see https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API/File_drag_and_drop
 */
"use client";

import { type FormEvent, type KeyboardEvent, useRef, useState } from "react";
import { AccountMenu } from "@/components/AccountMenu";
import { Brand } from "@/components/Brand";
import { CopyButton } from "@/components/CopyButton";
import { FileField } from "@/components/FileField";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ApiError, send } from "@/lib/api";
import { sealNote } from "@/lib/crypto";
import { MAX_FILE_SIZE } from "@/lib/files";
import type { Locale } from "@/lib/locales";
import { errorText, messages } from "@/lib/messages";
import { FIELD, PRIMARY_BUTTON, TEXT_BUTTON } from "@/lib/styles";
import type { Account } from "@/lib/types";

/** Largest length of a note, in characters. */
const MAX_LENGTH = 10_000;

/** Properties of the composer. */
interface ComposerProps {
  locale: Locale;
  account: Account;
  accountUrl: string;
}

/** Form that encrypts a note and shows its link. */
export function Composer({ locale, account, accountUrl }: ComposerProps) {
  const { composer: texts, copy, languages } = messages[locale];
  const [text, setText] = useState("");
  const [file, setFile] = useState<File>();
  const fileInput = useRef<HTMLInputElement>(null);
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const isEmpty = !text.trim() && !file;

  /** Attaches a file, or shows an error if it is too large. */
  const attach = (next: File | undefined) => {
    const isTooLarge = next !== undefined && next.size > MAX_FILE_SIZE;
    setError(isTooLarge ? texts.fileTooLarge : "");
    if (!isTooLarge) {
      setFile(next);
    }
  };

  /** Attaches the first file of a paste or a drop instead of the default action. */
  const attachFrom = (
    event: { preventDefault: () => void },
    data: DataTransfer,
  ) => {
    if (data.files[0]) {
      event.preventDefault();
      attach(data.files[0]);
    }
  };

  /** Runs a request and shows its error. */
  const run = async (action: () => Promise<void>) => {
    setError("");
    setIsPending(true);
    try {
      await action();
    } catch (cause) {
      setError(errorText(texts, cause instanceof ApiError ? cause.code : ""));
    }
    setIsPending(false);
  };

  const create = (event: FormEvent) => {
    event.preventDefault();
    if (isPending || isEmpty) {
      return;
    }
    void run(async () => {
      const { form, secret } = await sealNote(text, file);
      await send("POST", "/api/notes", form);
      setText("");
      setFile(undefined);
      setLink(`${window.location.origin}/n#${secret}`);
    });
  };

  /** Submits the form with Enter and opens the file dialog with O, with the Command or Control key. */
  const handleShortcut = (event: KeyboardEvent<HTMLFormElement>) => {
    if (!event.metaKey && !event.ctrlKey) {
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      event.currentTarget.requestSubmit();
    } else if (event.code === "KeyO") {
      event.preventDefault();
      fileInput.current?.click();
    }
  };

  const signOut = () =>
    run(async () => {
      await send("POST", "/api/sign-out");
      window.location.reload();
    });

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-6">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="mr-auto">
          <Brand locale={locale} />
        </span>
        <LanguageSwitcher current={locale} label={languages} />
        <AccountMenu
          account={account}
          accountUrl={accountUrl}
          texts={texts}
          onSignOut={signOut}
        />
      </header>
      <main className="mt-14 flex flex-col items-start gap-5">
        {link ? (
          <>
            <h1 className="text-3xl">{texts.ready}</h1>
            <input
              readOnly
              value={link}
              aria-label={texts.link}
              onFocus={(event) => event.target.select()}
              className={`font-mono text-base ${FIELD}`}
            />
            <p>{texts.linkHint}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <CopyButton text={link} label={texts.copyLink} texts={copy} />
              <button
                type="button"
                onClick={() => setLink("")}
                className={TEXT_BUTTON}
              >
                {texts.another}
              </button>
            </div>
          </>
        ) : (
          <form
            onSubmit={create}
            onKeyDown={handleShortcut}
            onPaste={(event) => attachFrom(event, event.clipboardData)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => attachFrom(event, event.dataTransfer)}
            className="flex w-full flex-col items-start gap-5"
          >
            <h1 className="text-3xl">
              <label htmlFor="note">{texts.heading}</label>
            </h1>
            <textarea
              id="note"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder={texts.placeholder}
              maxLength={MAX_LENGTH}
              rows={8}
              autoFocus
              aria-describedby="note-hint"
              aria-keyshortcuts="Meta+Enter Control+Enter Meta+O Control+O"
              autoComplete="off"
              spellCheck={false}
              className={`font-mono text-base ${FIELD}`}
            />
            <FileField
              locale={locale}
              file={file}
              inputRef={fileInput}
              onChange={attach}
            />
            <p id="note-hint" className="text-base text-muted">
              {texts.hint}
            </p>
            <button
              type="submit"
              disabled={isPending || isEmpty}
              className={PRIMARY_BUTTON}
            >
              {texts.create}
            </button>
          </form>
        )}
        {error && (
          <p role="alert" className="text-danger">
            {error}
          </p>
        )}
      </main>
    </div>
  );
}
