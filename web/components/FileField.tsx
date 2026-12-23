/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file
 */
import type { RefObject } from "react";
import { formatSize } from "@/lib/files";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { TEXT_BUTTON } from "@/lib/styles";

/** Properties of the file field. */
interface FileFieldProps {
  locale: Locale;
  file: File | undefined;
  /** Hidden input that opens the file dialog. */
  inputRef: RefObject<HTMLInputElement | null>;
  onChange: (file: File | undefined) => void;
}

/** Button that attaches a file, or the attached file with a button that removes it. */
export function FileField({
  locale,
  file,
  inputRef,
  onChange,
}: FileFieldProps) {
  const { composer: texts } = messages[locale];
  return (
    <div className="flex max-w-full flex-wrap items-baseline gap-x-4 gap-y-1">
      <input
        ref={inputRef}
        type="file"
        hidden
        onChange={(event) => {
          onChange(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      {file && (
        <span className="min-w-0 wrap-anywhere">
          {file.name}{" "}
          <span className="text-base text-muted">
            {formatSize(file.size, locale)}
          </span>
        </span>
      )}
      <button
        type="button"
        onClick={() => (file ? onChange(undefined) : inputRef.current?.click())}
        className={TEXT_BUTTON}
      >
        {file ? texts.removeFile : texts.attachFile}
      </button>
    </div>
  );
}
