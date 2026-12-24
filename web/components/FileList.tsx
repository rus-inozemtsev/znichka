import { FileRow } from "@/components/FileRow";
import { formatSize } from "@/lib/files";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { QUIET_BUTTON } from "@/lib/styles";

/** Properties of the list. */
interface FileListProps {
  locale: Locale;
  files: File[];
  onRemove: (file: File) => void;
}

/** List of the files that are attached to a new note. */
export function FileList({ locale, files, onRemove }: FileListProps) {
  const { composer: texts } = messages[locale];
  if (files.length === 0) {
    return null;
  }
  return (
    <ul className="divide-y divide-line border-t border-line">
      {files.map((file, index) => (
        <FileRow
          key={`${index} ${file.name}`}
          name={file.name}
          details={formatSize(file.size, locale)}
        >
          <button
            type="button"
            aria-label={`${texts.removeFile}: ${file.name}`}
            onClick={() => onRemove(file)}
            className={`text-muted ${QUIET_BUTTON}`}
          >
            {texts.removeFile}
          </button>
        </FileRow>
      ))}
    </ul>
  );
}
