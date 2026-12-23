/**
 * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#download
 */
import type { NoteFile } from "@/lib/crypto";
import type { Locale } from "@/lib/locales";

/** Number of bytes in a megabyte. */
const MEGABYTE = 1024 * 1024;

/** Largest size of a file in a note, in bytes. */
export const MAX_FILE_SIZE = 5 * MEGABYTE;

/** Time after which the memory of a saved file is released, in milliseconds. */
const RELEASE_DELAY = 60_000;

/** Formats a size in kilobytes, or in megabytes if it is at least one. */
export function formatSize(size: number, locale: Locale): string {
  const isLarge = size >= MEGABYTE;
  return new Intl.NumberFormat(locale, {
    style: "unit",
    unit: isLarge ? "megabyte" : "kilobyte",
    maximumFractionDigits: 1,
  }).format(isLarge ? size / MEGABYTE : Math.ceil(size / 1024));
}

/** Saves a file from the memory of the page to the downloads. */
export function saveFile({ name, content }: NoteFile): void {
  const url = URL.createObjectURL(content);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), RELEASE_DELAY);
}
