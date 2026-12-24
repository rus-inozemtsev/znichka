import { CopyButton } from "@/components/CopyButton";
import type { ComposerMessages, Messages } from "@/lib/messages";
import { PANEL, PANEL_BAR, QUIET_BUTTON } from "@/lib/styles";

/** Properties of the link. */
interface NoteLinkProps {
  link: string;
  texts: ComposerMessages;
  copyTexts: Messages["copy"];
  onStart: () => void;
}

/** Link of a new note with the buttons that copy it and start another note. */
export function NoteLink({ link, texts, copyTexts, onStart }: NoteLinkProps) {
  return (
    <>
      <h1 className="mb-2 text-2xl">{texts.ready}</h1>
      <div className={`border-line ${PANEL}`}>
        <input
          readOnly
          value={link}
          aria-label={texts.link}
          onFocus={(event) => event.target.select()}
          className="w-full px-4 py-4 font-mono text-sm pointer-coarse:text-base text-ellipsis outline-none"
        />
        <div className={PANEL_BAR}>
          <CopyButton text={link} label={texts.copyLink} texts={copyTexts} />
          <button
            type="button"
            onClick={onStart}
            className={`ml-auto ${QUIET_BUTTON}`}
          >
            {texts.another}
          </button>
        </div>
      </div>
      <p className="-mt-1 text-sm text-muted">{texts.linkHint}</p>
    </>
  );
}
