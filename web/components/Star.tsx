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

/** Delay between the appearance of adjacent diagonals, in milliseconds. */
const STITCH_DELAY = 60;

/** Crosses ordered from the tail of the star to its head. */
const CROSSES = PATTERN.flatMap((row, y) =>
  Array.from(row, (cell, x) => ({ x, y, isCross: cell === "X" })),
).filter(({ isCross }) => isCross);

/** Properties of the ornament. */
interface StarProps {
  className: string;
  /** Description for screen readers. Without it the ornament is decorative. */
  label?: string;
  isAnimated?: boolean;
}

/** Ornament "Znichka": a falling star of cross-stitches. */
export function Star({ className, label, isAnimated }: StarProps) {
  const last = PATTERN.length - 1;
  return (
    <svg
      viewBox={`-0.7 -0.7 ${last + 1.4} ${last + 1.4}`}
      className={`fill-none stroke-red-700 ${className}`}
      strokeWidth={0.29}
      strokeLinecap="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {CROSSES.map(({ x, y }) => (
        <path
          key={`${x} ${y}`}
          d={`M${x - 0.32} ${y - 0.32}l.64 .64m0-.64l-.64 .64`}
          className={
            isAnimated
              ? "animate-stitch [transform-box:fill-box] origin-center"
              : ""
          }
          style={
            isAnimated
              ? { animationDelay: `${(last - x + y) * STITCH_DELAY}ms` }
              : undefined
          }
        />
      ))}
    </svg>
  );
}
