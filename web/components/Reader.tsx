/**
 * @see https://react.dev/reference/react/useEffect
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event
 */
"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { ApiError, send } from "@/lib/api";
import { deriveKeys, isSecret, unsealNote } from "@/lib/crypto";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { PRIMARY_BUTTON, TEXT_BUTTON } from "@/lib/styles";

/** Stage of reading a note. */
type Stage =
  | { kind: "loading" | "damaged" | "gone" | "failed" }
  | { kind: "ready"; id: string; key: CryptoKey }
  | { kind: "opened"; text: string };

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
 * - asks the API whether the note exists
 */
async function findNote(): Promise<Stage> {
  const secret = window.location.hash.slice(1);
  if (!isSecret(secret)) {
    return { kind: "damaged" };
  }
  try {
    const { id, key } = await deriveKeys(secret);
    await send("GET", `/api/notes/${id}`);
    return { kind: "ready", id, key };
  } catch (error) {
    return errorStage(error);
  }
}

/** Opens a note, which deletes it from the server, and decrypts it. */
async function openNote(id: string, key: CryptoKey): Promise<Stage> {
  try {
    const { ciphertext } = await send<{ ciphertext: string }>(
      "POST",
      `/api/notes/${id}/open`,
    );
    return { kind: "opened", text: await unsealNote(ciphertext, key) };
  } catch (error) {
    return errorStage(error);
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
          <pre className="w-full rounded-lg border border-line bg-white px-4 py-3 font-mono text-base wrap-anywhere whitespace-pre-wrap">
            {stage.text}
          </pre>
          <p>{texts.openedHint}</p>
          <CopyButton text={stage.text} label={texts.copyText} texts={copy} />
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
