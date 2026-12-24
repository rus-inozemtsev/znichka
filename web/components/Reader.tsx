/**
 * @see https://react.dev/reference/react/useEffect
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event
 */
"use client";

import { useEffect, useState } from "react";
import { OpenedNote } from "@/components/OpenedNote";
import { ReaderCard } from "@/components/ReaderCard";
import { LOCALES, type Locale } from "@/lib/locales";
import type { Messages, ReaderMessages } from "@/lib/messages";
import { findNote, openNote, type Stage } from "@/lib/reading";
import { TEXT_BUTTON } from "@/lib/styles";

/** Properties of the reader. */
interface ReaderProps {
  locale: Locale;
  texts: ReaderMessages;
  copyTexts: Messages["copy"];
}

/** Note of the link. It is opened only after a press of the button. */
export function Reader({ locale, texts, copyTexts }: ReaderProps) {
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
            className="ui-button ui-button-primary ui-page-size mt-4"
          >
            {texts.open}
          </button>
        </ReaderCard>
      );
    case "opened":
      return (
        <OpenedNote
          locale={locale}
          text={stage.text}
          files={stage.files}
          texts={texts}
          copyTexts={copyTexts}
        />
      );
    default:
      return (
        <ReaderCard title={texts[stage.kind]} text={texts[`${stage.kind}Hint`]}>
          {stage.kind === "failed" ? (
            <button
              type="button"
              autoFocus
              onClick={() => window.location.reload()}
              className="ui-button ui-button-primary ui-page-size mt-4"
            >
              {texts.retry}
            </button>
          ) : (
            <a href={LOCALES[locale]} className={`mt-4 ${TEXT_BUTTON}`}>
              {texts.write}
            </a>
          )}
        </ReaderCard>
      );
  }
}
