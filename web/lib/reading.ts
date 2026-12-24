/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage
 */
import { ApiError, send, sendForBytes } from "@/lib/api";
import {
  deriveKeys,
  isSecret,
  newClaim,
  type NoteFile,
  unsealFiles,
  unsealNote,
} from "@/lib/crypto";

/** Stage of reading a note. */
export type Stage =
  | { kind: "loading" | "damaged" | "gone" | "failed" }
  | { kind: "ready"; id: string; key: CryptoKey; hasFile: boolean }
  | { kind: "opened"; text: string; files: NoteFile[] };

/** Chooses the stage that shows an error of the API. */
function errorStage(error: unknown): Stage {
  const isGone = error instanceof ApiError && error.code === "note_not_found";
  return { kind: isGone ? "gone" : "failed" };
}

/**
 * Finds the note of the link without opening it.
 *
 * - takes the secret from the address
 * - derives the identifier and the key
 * - offers to continue if this tab has started to open the note
 * - otherwise asks the API whether the note exists
 */
export async function findNote(): Promise<Stage> {
  const secret = window.location.hash.slice(1);
  if (!isSecret(secret)) {
    return { kind: "damaged" };
  }
  try {
    const { id, key } = await deriveKeys(secret);
    if (sessionStorage.getItem(id)) {
      return { kind: "ready", id, key, hasFile: false };
    }
    const { hasFile } = await send<{ hasFile: boolean }>(
      "GET",
      `/api/notes/${id}`,
    );
    return { kind: "ready", id, key, hasFile };
  } catch (error) {
    return errorStage(error);
  }
}

/**
 * Tells the API that the note is received, after which the API deletes it.
 *
 * - forgets the claim if the API has answered
 * - leaves the note to the scheduled cleanup if the request fails
 */
async function confirmNote(id: string, claim: string): Promise<void> {
  try {
    await send("POST", `/api/notes/${id}/received`, { claim });
    sessionStorage.removeItem(id);
  } catch (error) {
    console.error(error);
  }
}

/**
 * Opens a note.
 *
 * - remembers the claim in the tab, so that an interrupted attempt can be repeated
 * - receives and decrypts the text and the files
 * - confirms that the note is received
 */
export async function openNote(id: string, key: CryptoKey): Promise<Stage> {
  try {
    const claim = sessionStorage.getItem(id) ?? newClaim();
    sessionStorage.setItem(id, claim);
    const path = `/api/notes/${id}`;
    const { ciphertext, hasFile } = await send<{
      ciphertext: string;
      hasFile: boolean;
    }>("POST", `${path}/open`, { claim });
    const text = await unsealNote(ciphertext, key);
    const files = hasFile
      ? await unsealFiles(
          await sendForBytes("POST", `${path}/file`, { claim }),
          key,
        )
      : [];
    await confirmNote(id, claim);
    return { kind: "opened", text, files };
  } catch (error) {
    const stage = errorStage(error);
    if (stage.kind === "gone") {
      sessionStorage.removeItem(id);
    }
    return stage;
  }
}
