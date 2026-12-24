/**
 * @see https://react.dev/reference/react/useState
 * @see https://react.dev/reference/react/useEffectEvent
 * @see https://developer.mozilla.org/en-US/docs/Web/API/ClipboardEvent/clipboardData
 */
"use client";

import {
  type FormEvent,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { AccountMenu } from "@/components/AccountMenu";
import { Brand } from "@/components/Brand";
import { CopyButton } from "@/components/CopyButton";
import { FileField } from "@/components/FileField";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ABOUT_PATHS } from "@/lib/about";
import { ApiError, send } from "@/lib/api";
import { sealNote } from "@/lib/crypto";
import { canAttach, hasFolder } from "@/lib/files";
import type { Locale } from "@/lib/locales";
import { errorText, messages } from "@/lib/messages";
import { FIELD, PRIMARY_BUTTON, TEXT_BUTTON } from "@/lib/styles";
import type { Account } from "@/lib/types";
import { useFileDrop } from "@/lib/use-file-drop";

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
  const [files, setFiles] = useState<File[]>([]);
  const noteInput = useRef<HTMLTextAreaElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const isEmpty = !text.trim() && files.length === 0;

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
      const { form: note, secret } = await sealNote(text, files);
      await send("POST", "/api/notes", note);
      setText("");
      setFiles([]);
      setLink(`${window.location.origin}/n#${secret}`);
    });
  };

  /** Submits the form with Enter and opens the file dialog with O, with the Command or Control key. */
  const handleShortcut = useEffectEvent((event: KeyboardEvent) => {
    if (!form.current || (!event.metaKey && !event.ctrlKey)) {
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      form.current.requestSubmit();
    } else if (event.code === "KeyO") {
      event.preventDefault();
      fileInput.current?.click();
    }
  });

  useEffect(() => {
    const handle = (event: KeyboardEvent) => handleShortcut(event);
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, []);

  const signOut = () =>
    run(async () => {
      await send("POST", "/api/sign-out");
      window.location.reload();
    });

  return (
    <>
      <header className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="mr-auto">
          <Brand locale={locale} isNewTab />
        </span>
        <LanguageSwitcher current={locale} label={languages} />
        <AccountMenu
          account={account}
          accountUrl={accountUrl}
          texts={texts}
          downloadLabel={messages[locale].download}
          aboutUrl={ABOUT_PATHS[locale]}
          onSignOut={signOut}
        />
      </header>
      {isDragging && (
        <p className="pointer-events-none fixed inset-4 z-40 flex items-center justify-center rounded-2xl border-2 border-dashed border-foreground bg-background/90 font-heading text-2xl font-semibold">
          {texts.dropFiles}
        </p>
      )}
      <main className="flex flex-1 flex-col items-start gap-5">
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
            ref={form}
            onPaste={(event) => {
              if (event.clipboardData.files.length > 0) {
                event.preventDefault();
                attachFrom(event.clipboardData);
              }
            }}
            className="flex w-full flex-col items-start gap-5"
          >
            <h1 className="text-3xl">
              <label htmlFor="note">{texts.heading}</label>
            </h1>
            <textarea
              id="note"
              ref={noteInput}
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
              files={files}
              inputRef={fileInput}
              onAdd={attach}
              onRemove={remove}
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
    </>
  );
}
