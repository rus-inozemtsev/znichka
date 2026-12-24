import { FileRow } from "@/components/FileRow";
import { formatSize } from "@/lib/files";
import type { Locale } from "@/lib/locales";

/** Properties of the list. */
interface FileListProps {
  locale: Locale;
  files: File[];
  removeLabel: string;
  onRemove: (file: File) => void;
}

/** List of the files that are attached to a new note. */
export function FileList({
  locale,
  files,
  removeLabel,
  onRemove,
}: FileListProps) {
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
            aria-label={`${removeLabel}: ${file.name}`}
            onClick={() => onRemove(file)}
            className="ui-button ui-button-quiet"
          >
            {removeLabel}
          </button>
        </FileRow>
      ))}
    </ul>
  );
}
