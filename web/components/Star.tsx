/**
 * @see https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/path
 */

/** Crosses of the ornament. Each "X" is a cross. */
const PATTERN = [
  "......X.X",
  ".....X.X.",
  "....X.X.X",
  ".....X.X.",
  "..X.X.X..",
  ".XXX.....",
  "XX.XX....",
  ".XXX.....",
  "..X......",
];

/** Positions of the crosses. */
const CROSSES = PATTERN.flatMap((row, y) =>
  Array.from(row, (cell, x) => ({ x, y, isCross: cell === "X" })),
).filter(({ isCross }) => isCross);

/** Decorative ornament "Znichka": a falling star of cross-stitches. */
export function Star({ className }: { className: string }) {
  const last = PATTERN.length - 1;
  return (
    <svg
      viewBox={`-0.7 -0.7 ${last + 1.4} ${last + 1.4}`}
      className={`fill-none stroke-current ${className}`}
      strokeWidth={0.29}
      strokeLinecap="round"
      aria-hidden
    >
      {CROSSES.map(({ x, y }) => (
        <path
          key={`${x} ${y}`}
          d={`M${x - 0.32} ${y - 0.32}l.64 .64m0-.64l-.64 .64`}
        />
      ))}
    </svg>
  );
}
