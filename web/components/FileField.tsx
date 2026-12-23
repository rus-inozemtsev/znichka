/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file
 */
import type { RefObject } from "react";
import { formatSize, MAX_TOTAL_SIZE, totalSize } from "@/lib/files";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { TEXT_BUTTON } from "@/lib/styles";

/** Properties of the file field. */
interface FileFieldProps {
  locale: Locale;
  files: File[];
  /** Hidden input that opens the file dialog. */
  inputRef: RefObject<HTMLInputElement | null>;
  onAdd: (files: File[]) => void;
  onRemove: (file: File) => void;
}

/** List of the attached files and a button that attaches more. */
export function FileField({
  locale,
  files,
  inputRef,
  onAdd,
  onRemove,
}: FileFieldProps) {
  const { composer: texts } = messages[locale];
  return (
    <div className="flex w-full flex-col items-start gap-3">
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
      {files.length > 0 && (
        <ul className="w-full divide-y divide-line rounded-lg border border-line">
          {files.map((file, index) => (
            <li
              key={`${index} ${file.name}`}
              className="flex items-baseline gap-4 px-3 py-2"
            >
              <span className="min-w-0 flex-1 wrap-anywhere">
                {file.name}{" "}
                <span className="text-base text-muted">
                  {formatSize(file.size, locale)}
                </span>
              </span>
              <button
                type="button"
                aria-label={`${texts.removeFile}: ${file.name}`}
                onClick={() => onRemove(file)}
                className={TEXT_BUTTON}
              >
                {texts.removeFile}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={TEXT_BUTTON}
        >
          {texts.attachFiles}
        </button>
        {files.length > 0 && (
          <span className="text-base text-muted">
            {formatSize(totalSize(files), locale)} /{" "}
            {formatSize(MAX_TOTAL_SIZE, locale)}
          </span>
        )}
      </div>
    </div>
  );
}
