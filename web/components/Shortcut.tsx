/**
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/kbd
 */

/** Keyboard shortcut next to the label of a button. It is hidden on narrow screens. */
export function Shortcut({ keys }: { keys: string }) {
  return (
    <kbd
      aria-hidden
      className="hidden font-sans text-sm font-normal opacity-60 sm:inline"
    >
      {keys}
    </kbd>
  );
}
