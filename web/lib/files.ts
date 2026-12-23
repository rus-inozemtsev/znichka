/**
 * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#download
 * @see https://developer.mozilla.org/en-US/docs/Web/API/DataTransferItem/webkitGetAsEntry
 * @see https://github.com/Touffy/client-zip
 */
import { downloadZip } from "client-zip";
import type { NoteFile } from "@/lib/crypto";
import type { Locale } from "@/lib/locales";

/** Number of bytes in a megabyte. */
const MEGABYTE = 1024 * 1024;

/** Largest total size of the files in a note, in bytes. */
export const MAX_TOTAL_SIZE = 20 * MEGABYTE;

/** Largest number of files in a note. */
const MAX_FILES = 100;

/** Name of the archive with all files of a note. */
const ARCHIVE_NAME = "znichka.zip";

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

/** Returns the total size of files, in bytes. */
export function totalSize(files: File[]): number {
  return files.reduce((total, { size }) => total + size, 0);
}

/** Checks that files fit in one note. */
export function canAttach(files: File[]): boolean {
  return files.length <= MAX_FILES && totalSize(files) <= MAX_TOTAL_SIZE;
}

/** Checks that pasted or dropped data has a folder. */
export function hasFolder(data: DataTransfer): boolean {
  return Array.from(data.items).some(
    (item) => item.webkitGetAsEntry()?.isDirectory,
  );
}

/**
 * Makes the names of files unique and safe for an archive.
 *
 * - replaces the separators of folders
 * - adds a number before the extension of a repeated name
 */
export function archiveNames(names: string[]): string[] {
  const used = new Set<string>();
  return names.map((original) => {
    const name = original.replace(/[/\\]/g, "_");
    const dot = name.lastIndexOf(".");
    const base = dot > 0 ? name.slice(0, dot) : name;
    const extension = dot > 0 ? name.slice(dot) : "";
    let unique = name;
    for (let number = 2; used.has(unique.toLowerCase()); number += 1) {
      unique = `${base} (${number})${extension}`;
    }
    used.add(unique.toLowerCase());
    return unique;
  });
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

/** Saves files as one archive. */
export async function saveArchive(files: NoteFile[]): Promise<void> {
  const names = archiveNames(files.map(({ name }) => name));
  const entries = files.map(({ content }, index) => ({
    name: names[index],
    input: content,
  }));
  saveFile({ name: ARCHIVE_NAME, content: await downloadZip(entries).blob() });
}
