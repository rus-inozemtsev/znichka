/**
 * @see https://react.dev/reference/react/useEffect
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage
 */
"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { FilesView } from "@/components/FilesView";
import { ApiError, send, sendForBytes } from "@/lib/api";
import {
  deriveKeys,
  isSecret,
  newClaim,
  type NoteFile,
  unsealFiles,
  unsealNote,
} from "@/lib/crypto";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { PRIMARY_BUTTON, TEXT_BUTTON } from "@/lib/styles";

/** Stage of reading a note. */
type Stage =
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
async function findNote(): Promise<Stage> {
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
async function openNote(id: string, key: CryptoKey): Promise<Stage> {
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

/** Note of the link. It is opened only after a press of the button. */
export function Reader({ locale }: { locale: Locale }) {
  const { reader: texts, copy } = messages[locale];
  const [stage, setStage] = useState<Stage>({ kind: "loading" });

  useEffect(() => {
    const find = async () => setStage(await findNote());
    void find();
    window.addEventListener("hashchange", find);
    return () => window.removeEventListener("hashchange", find);
  }, []);

  switch (stage.kind) {
    case "loading":
      return <p className="text-muted">{texts.loading}</p>;
    case "ready":
      return (
        <>
          <h1 className="text-3xl">{texts.ready}</h1>
          <p>{texts.readyHint}</p>
          {stage.hasFile && <p>{texts.fileHint}</p>}
          <button
            type="button"
            autoFocus
            onClick={async () => {
              setStage({ kind: "loading" });
              setStage(await openNote(stage.id, stage.key));
            }}
            className={PRIMARY_BUTTON}
          >
            {texts.open}
          </button>
        </>
      );
    case "opened":
      return (
        <>
          <h1 className="text-3xl">{texts.opened}</h1>
          {stage.text && (
            <>
              <pre className="w-full rounded-lg border border-line bg-white px-4 py-3 font-mono text-base wrap-anywhere whitespace-pre-wrap">
                {stage.text}
              </pre>
              <CopyButton
                text={stage.text}
                label={texts.copyText}
                texts={copy}
                hasFocus={stage.files.length === 0}
              />
            </>
          )}
          {stage.files.length > 0 && (
            <FilesView files={stage.files} locale={locale} />
          )}
          <p>{texts.openedHint}</p>
        </>
      );
    default:
      return (
        <>
          <h1 className="text-3xl">{texts[stage.kind]}</h1>
          <p>{texts[`${stage.kind}Hint`]}</p>
          {stage.kind === "failed" && (
            <button
              type="button"
              autoFocus
              onClick={() => window.location.reload()}
              className={TEXT_BUTTON}
            >
              {texts.retry}
            </button>
          )}
        </>
      );
  }
}
