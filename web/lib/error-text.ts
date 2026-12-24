import type { ComposerMessages } from "@/lib/messages";

/** Returns the text of an API error for the user. */
export function errorText(texts: ComposerMessages, code: string): string {
  switch (code) {
    case "unauthorized":
      return texts.signedOut;
    case "too_many_notes":
      return texts.tooManyNotes;
    default:
      return texts.failed;
  }
}
