/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/instrumentation
 */

/**
 * Prepares the server before its first request.
 *
 * - hides the identifiers of notes in the log of the Node.js server
 */
export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { hideNoteIds } = await import("@/lib/hide-note-ids");
    hideNoteIds();
  }
}
