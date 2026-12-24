/**
 * @see https://react.dev/reference/react/useState
 * @see https://react.dev/reference/react/useEffectEvent
 * @see https://developer.mozilla.org/en-US/docs/Web/API/ClipboardEvent/clipboardData
 * @see https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event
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
import { PageHeader } from "@/components/PageHeader";
import { CopyButton } from "@/components/CopyButton";
import { FileButton } from "@/components/FileButton";
import { FileList } from "@/components/FileList";
import { KeysDialog } from "@/components/KeysDialog";
import { Shortcut } from "@/components/Shortcut";
import { ApiError, send } from "@/lib/api";
import { sealNote } from "@/lib/crypto";
import { canAttach, hasFolder } from "@/lib/files";
import { DOWNLOAD_URL } from "@/lib/download";
import { LOCALES, type Locale } from "@/lib/locales";
import { errorText, messages } from "@/lib/messages";
import {
  ACTION_BUTTON,
  HEADER_LINK,
  PANEL,
  PANEL_BAR,
  QUIET_BUTTON,
} from "@/lib/styles";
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
  const { composer: texts, copy } = messages[locale];
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const noteInput = useRef<HTMLTextAreaElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [hasKeys, setHasKeys] = useState(false);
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

  /** Opens an empty form, or returns the focus to the current one. */
  const startNote = () => {
    setLink("");
    noteInput.current?.focus();
  };

  /**
   * Handles the keys of the form.
   *
   * - identifies a letter by its position, so that every keyboard layout works
   * - ignores the keys while the list of keys is open
   * - ignores keys without modifiers in a field
   * - runs the action of the key
   */
  const handleShortcut = useEffectEvent((event: KeyboardEvent) => {
    if (hasKeys || event.isComposing || event.repeat) {
      return;
    }
    const isCommand = event.metaKey || event.ctrlKey;
    const isField =
      event.target instanceof HTMLElement &&
      event.target.matches("input, textarea");
    const isPlain = !isCommand && !event.altKey && !isField;
    let action: (() => void) | undefined;
    if (event.code === "Slash" && (isCommand || (isPlain && event.shiftKey))) {
      action = () => setHasKeys(true);
    } else if (
      event.code === "KeyN" &&
      (isPlain || (event.ctrlKey && event.altKey))
    ) {
      action = startNote;
    } else if (event.key === "Enter" && isCommand && form.current) {
      action = () => form.current?.requestSubmit();
    } else if (event.code === "KeyO" && isCommand && form.current) {
      action = () => fileInput.current?.click();
    }
    if (action) {
      event.preventDefault();
      action();
    }
  });

  useEffect(() => {
    const handle = (event: KeyboardEvent) => handleShortcut(event);
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, []);

  useEffect(() => {
    if (isEmpty) {
      return;
    }
    const ask = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [isEmpty]);

  const signOut = () =>
    run(async () => {
      await send("POST", "/api/sign-out");
      window.location.reload();
    });

  return (
    <>
      <PageHeader
        brand={<Brand locale={locale} href={LOCALES[locale]} isNewTab />}
      >
        <a href={DOWNLOAD_URL} className={`hidden sm:inline ${HEADER_LINK}`}>
          {messages[locale].download}
        </a>
        <AccountMenu
          locale={locale}
          account={account}
          accountUrl={accountUrl}
          onShowKeys={() => setHasKeys(true)}
          onSignOut={signOut}
        />
      </PageHeader>
      {isDragging && (
        <p className="pointer-events-none fixed inset-4 z-40 flex items-center justify-center rounded-2xl border-2 border-dashed border-foreground bg-background/90 text-center text-2xl font-semibold">
          {texts.dropFiles}
        </p>
      )}
      <main className="mx-auto flex w-full max-w-text flex-1 flex-col gap-4">
        {link ? (
          <>
            <h1 className="text-2xl">{texts.ready}</h1>
            <div className={`border-line ${PANEL}`}>
              <input
                readOnly
                value={link}
                aria-label={texts.link}
                onFocus={(event) => event.target.select()}
                className="w-full px-4 py-4 font-mono text-sm pointer-coarse:text-base text-ellipsis outline-none"
              />
              <div className={PANEL_BAR}>
                <CopyButton text={link} label={texts.copyLink} texts={copy} />
                <button
                  type="button"
                  onClick={startNote}
                  className={`ml-auto ${QUIET_BUTTON}`}
                >
                  {texts.another}
                </button>
              </div>
            </div>
            <p className="text-sm text-muted">{texts.linkHint}</p>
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
            className="flex flex-col gap-4"
          >
            <h1 className="text-2xl">
              <label htmlFor="note">{texts.heading}</label>
            </h1>
            <div
              className={`border-field focus-within:border-foreground ${PANEL}`}
            >
              <textarea
                id="note"
                ref={noteInput}
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder={texts.placeholder}
                maxLength={MAX_LENGTH}
                rows={9}
                autoFocus
                aria-describedby="note-hint"
                aria-keyshortcuts="Meta+Enter Control+Enter"
                autoComplete="off"
                spellCheck={false}
                className="block w-full resize-none px-4 py-3 font-mono text-sm pointer-coarse:text-base outline-none"
              />
              <FileList locale={locale} files={files} onRemove={remove} />
              <div className={PANEL_BAR}>
                <FileButton
                  locale={locale}
                  files={files}
                  inputRef={fileInput}
                  onAdd={attach}
                />
                <button
                  type="submit"
                  disabled={isPending || isEmpty}
                  className={`ml-auto ${ACTION_BUTTON}`}
                >
                  {texts.create}
                  <Shortcut keys="⌘↩" />
                </button>
              </div>
            </div>
            <p id="note-hint" className="text-sm text-muted">
              {texts.hint}
            </p>
          </form>
        )}
        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}
      </main>
      {hasKeys && (
        <KeysDialog texts={texts} onClose={() => setHasKeys(false)} />
      )}
    </>
  );
}
