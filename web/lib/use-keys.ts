/**
 * @see https://react.dev/reference/react/useSyncExternalStore
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Navigator/platform
 */
import { useSyncExternalStore } from "react";

/** Names of the modifier keys outside of macOS. */
const NAMES: Record<string, string> = { "⌘": "Ctrl+", "⌃⌥": "Ctrl+Alt+" };

/** Subscribes to nothing, because the platform does not change. */
const subscribe = () => () => {};

/** Returns a function that writes a macOS shortcut in the form of the platform of the visitor. */
export function useKeys(): (keys: string) => string {
  const isApple = useSyncExternalStore(
    subscribe,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => true,
  );
  return (keys) =>
    isApple
      ? keys
      : keys
          .replace(/⌃⌥|⌘/g, (modifier) => NAMES[modifier])
          .replace("↩", "Enter");
}
