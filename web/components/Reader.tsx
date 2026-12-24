/**
 * @see https://react.dev/reference/react/useEffect
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage
 */
"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { FilesView } from "@/components/FilesView";
import { ReaderCard } from "@/components/ReaderCard";
import { ApiError, send, sendForBytes } from "@/lib/api";
import {
  deriveKeys,
  isSecret,
  newClaim,
  type NoteFile,
  unsealFiles,
  unsealNote,
} from "@/lib/crypto";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import {
  PANEL,
  PANEL_BAR,
  PRIMARY_BUTTON,
  SECONDARY_BUTTON,
} from "@/lib/styles";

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

/** Returns the reminder to save the files. */
function filesHint(
  files: NoteFile[],
  texts: { saveFileHint: string; saveAllHint: string },
): string {
  return files.length === 1 ? texts.saveFileHint : texts.saveAllHint;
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
      return <p className="m-auto text-muted">{texts.loading}</p>;
    case "ready":
      return (
        <ReaderCard title={texts.ready} text={texts.readyHint}>
          {stage.hasFile && <p className="text-muted">{texts.fileHint}</p>}
          <button
            type="button"
            autoFocus
            onClick={async () => {
              setStage({ kind: "loading" });
              setStage(await openNote(stage.id, stage.key));
            }}
            className={`mt-2 ${PRIMARY_BUTTON}`}
          >
            {texts.open}
          </button>
        </ReaderCard>
      );
    case "opened": {
      const hasFiles = stage.files.length > 0;
      return (
        <>
          <h1 className="text-2xl">{texts.opened}</h1>
          {stage.text && (
            <div className={PANEL}>
              <pre className="min-h-24 px-4 py-3 font-mono text-base wrap-anywhere whitespace-pre-wrap">
                {stage.text}
              </pre>
              <div className={PANEL_BAR}>
                <CopyButton
                  text={stage.text}
                  label={texts.copyText}
                  texts={copy}
                  isPrimary={!hasFiles}
                  hasFocus={!hasFiles}
                />
              </div>
            </div>
          )}
          {hasFiles && <FilesView files={stage.files} locale={locale} />}
          <p className="text-sm text-muted">
            {texts.openedHint} {hasFiles && filesHint(stage.files, texts)}
          </p>
        </>
      );
    }
    default:
      return (
        <ReaderCard title={texts[stage.kind]} text={texts[`${stage.kind}Hint`]}>
          {stage.kind === "failed" ? (
            <button
              type="button"
              autoFocus
              onClick={() => window.location.reload()}
              className={`mt-2 ${PRIMARY_BUTTON}`}
            >
              {texts.retry}
            </button>
          ) : (
            <a href={LOCALES[locale]} className={`mt-2 ${SECONDARY_BUTTON}`}>
              {texts.write}
            </a>
          )}
        </ReaderCard>
      );
  }
}
