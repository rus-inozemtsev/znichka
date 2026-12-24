/**
 * @see https://react.dev/reference/react/useEffectEvent
 * @see https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code
 */
import { useEffect, useEffectEvent } from "react";
import { KEYS_DIALOG_ID } from "@/lib/keys-dialog";

/** Actions of the form that have keys. */
interface ComposerActions {
  /** Creates the link. It is absent while there is no form. */
  create?: () => void;
  /** Opens the file dialog. It is absent while there is no form. */
  chooseFiles?: () => void;
  startNote: () => void;
}

/** Returns the window with the list of keys. */
function findKeysDialog(): HTMLDialogElement | null {
  return document.querySelector<HTMLDialogElement>(`dialog#${KEYS_DIALOG_ID}`);
}

/**
 * Finds the action of a pressed key.
 *
 * - identifies a letter by its position, so that every keyboard layout works
 * - ignores keys without modifiers in a field
 */
function findAction(
  event: KeyboardEvent,
  { create, chooseFiles, startNote }: ComposerActions,
): (() => void) | undefined {
  const isCommand = event.metaKey || event.ctrlKey;
  const isField =
    event.target instanceof HTMLElement &&
    event.target.matches("input, textarea");
  const isPlain = !isCommand && !event.altKey && !isField;
  if (event.code === "Slash" && (isCommand || (isPlain && event.shiftKey))) {
    return () => findKeysDialog()?.showModal();
  }
  if (event.code === "KeyN" && (isPlain || (event.ctrlKey && event.altKey))) {
    return startNote;
  }
  if (event.key === "Enter" && isCommand) {
    return create;
  }
  return event.code === "KeyO" && isCommand ? chooseFiles : undefined;
}

/** Runs the actions of the form by their keys while the list of keys is closed. */
export function useComposerKeys(actions: ComposerActions): void {
  const handle = useEffectEvent((event: KeyboardEvent) => {
    if (findKeysDialog()?.open || event.isComposing || event.repeat) {
      return;
    }
    const action = findAction(event, actions);
    if (action) {
      event.preventDefault();
      action();
    }
  });

  useEffect(() => {
    const listen = (event: KeyboardEvent) => handle(event);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);
}
