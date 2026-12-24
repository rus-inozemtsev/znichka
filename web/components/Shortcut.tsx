/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/kbd
 */
"use client";

import { useKeys } from "@/lib/use-keys";

/** Keyboard shortcut next to the label of a button. It is hidden on touch and narrow screens. */
export function Shortcut({ keys }: { keys: string }) {
  const format = useKeys();
  return (
    <kbd
      aria-hidden
      className="hidden rounded-md border border-current/25 px-1 font-sans text-xs font-normal opacity-70 sm:inline pointer-coarse:hidden"
    >
      {format(keys)}
    </kbd>
  );
}
