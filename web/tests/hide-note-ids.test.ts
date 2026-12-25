/**
 * @see https://bun.sh/docs/test/mocks#spies-with-spyon
 */
import { expect, spyOn, test } from "bun:test";
import { hideNoteIds } from "@/lib/hide-note-ids";

test("hides the identifiers of notes in the error log", () => {
  const id = "AAAAAAAAAAAAAAAAAAAAAA";
  const address = `http://znichka-api:3000/api/notes/${id}`;
  const log = spyOn(console, "error").mockImplementation(() => {});
  try {
    hideNoteIds();
    console.error(`Failed to proxy ${address}/open`, new Error("ECONNRESET"));
    console.error(new Error("no answer", { cause: { url: address } }));
    const [first, second] = log.mock.calls.map(([text]) => String(text));
    expect(first).toContain("/api/notes/[id]/open");
    expect(first).toContain("ECONNRESET");
    expect(second).toContain("no answer");
    expect(`${first}${second}`).not.toContain(id);
  } finally {
    log.mockRestore();
  }
});
