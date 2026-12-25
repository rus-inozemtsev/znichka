/**
 * @see https://nodejs.org/api/util.html#utilformatformat-args
 */
import { format } from "node:util";

/** Address of a note in the API with the identifier of the note. */
const NOTE_ADDRESS = /(\/api\/notes\/)[^\s/?#"'`]+/g;

/**
 * Replaces the identifiers of notes in the error log of the server.
 *
 * - turns the values of a record into one text
 * - replaces the identifier in every address of a note
 * - writes the text to the log
 */
export function hideNoteIds(): void {
  const write = console.error;
  console.error = (...values: unknown[]) =>
    write(format(...values).replace(NOTE_ADDRESS, "$1[id]"));
}
