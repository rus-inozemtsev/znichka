/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file
 */
import type { RefObject } from "react";
import { Shortcut } from "@/components/Shortcut";
import { formatSize, MAX_TOTAL_SIZE, totalSize } from "@/lib/files";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { QUIET_BUTTON } from "@/lib/styles";

/** Properties of the button. */
interface FileButtonProps {
  locale: Locale;
  files: File[];
  /** Hidden input that opens the file dialog. */
  inputRef: RefObject<HTMLInputElement | null>;
  onAdd: (files: File[]) => void;
}

/** Button that attaches files, with the total size of the attached ones. */
export function FileButton({
  locale,
  files,
  inputRef,
  onAdd,
}: FileButtonProps) {
  return (
    <>
      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        onChange={(event) => {
          onAdd(Array.from(event.target.files ?? []));
          event.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={QUIET_BUTTON}
      >
        {messages[locale].composer.attachFiles}
        <Shortcut keys="⌘O" />
      </button>
      {files.length > 0 && (
        <span className="order-last w-full px-2 pb-1 text-sm text-muted tabular-nums sm:order-none sm:w-auto sm:p-0">
          {formatSize(totalSize(files), locale)} /{" "}
          {formatSize(MAX_TOTAL_SIZE, locale)}
        </span>
      )}
    </>
  );
}
