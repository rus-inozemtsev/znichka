/**
 * @see https://react.dev/reference/react/useSyncExternalStore
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Navigator/platform
 */
"use client";

import { useSyncExternalStore } from "react";

/** Names of the modifier keys outside of macOS. */
const NAMES: Record<string, string> = { "⌘": "Ctrl+", "⌃⌥": "Ctrl+Alt+" };

/** Subscribes to nothing, because the platform does not change. */
const subscribe = () => () => {};

/** Name of a macOS shortcut in the form of the platform of the visitor. */
export function KeyName({ keys }: { keys: string }) {
  const isApple = useSyncExternalStore(
    subscribe,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => true,
  );
  return isApple
    ? keys
    : keys
        .replace(/⌃⌥|⌘/g, (modifier) => NAMES[modifier])
        .replace("↩", "Enter");
}
