/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/ClipboardEvent/clipboardData
 * @see https://react.dev/reference/react-dom/components/textarea
 */
import type { RefObject } from "react";
import { FileButton } from "@/components/FileButton";
import { FileList } from "@/components/FileList";
import { Shortcut } from "@/components/Shortcut";
import type { Locale } from "@/lib/locales";
import type { ComposerMessages } from "@/lib/messages";
import { ACTION_BUTTON, PANEL, PANEL_BAR } from "@/lib/styles";

/** Largest length of a note, in characters. */
const MAX_LENGTH = 10_000;

/** Properties of the form. */
interface NoteFormProps {
  locale: Locale;
  texts: ComposerMessages;
  text: string;
  files: File[];
  /** Forbids to send the form. */
  isDisabled: boolean;
  textRef: RefObject<HTMLTextAreaElement | null>;
  fileRef: RefObject<HTMLInputElement | null>;
  onText: (text: string) => void;
  onAdd: (files: File[]) => void;
  onPaste: (data: DataTransfer) => void;
  onRemove: (file: File) => void;
  onCreate: () => void;
}

/** Form with the text and the files of a new note. */
export function NoteForm(props: NoteFormProps) {
  const { locale, texts, files } = props;
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        props.onCreate();
      }}
      onPaste={(event) => {
        if (event.clipboardData.files.length > 0) {
          event.preventDefault();
          props.onPaste(event.clipboardData);
        }
      }}
      className="flex flex-col gap-4"
    >
      <h1 className="mb-2 text-2xl">
        <label htmlFor="note">{texts.heading}</label>
      </h1>
      <div className={`border-field focus-within:border-foreground ${PANEL}`}>
        <textarea
          id="note"
          ref={props.textRef}
          value={props.text}
          onChange={(event) => props.onText(event.target.value)}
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
        <FileList
          locale={locale}
          files={files}
          removeLabel={texts.removeFile}
          onRemove={props.onRemove}
        />
        <div className={PANEL_BAR}>
          <FileButton
            locale={locale}
            files={files}
            label={texts.attachFiles}
            inputRef={props.fileRef}
            onAdd={props.onAdd}
          />
          <button
            type="submit"
            disabled={props.isDisabled}
            className={`ml-auto ${ACTION_BUTTON}`}
          >
            {texts.create}
            <Shortcut keys="⌘↩" />
          </button>
        </div>
      </div>
      <p id="note-hint" className="-mt-1 text-sm text-muted">
        {texts.hint}
      </p>
    </form>
  );
}
