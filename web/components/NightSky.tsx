/**
 * @see https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/use
 * @see https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/overflow
 */
import { SCENE } from "@/lib/scene";

/** Half of the size of a cross, in cells of the pattern. */
const ARM = 0.32;

/** Number of columns and rows of the pattern. */
const WIDTH = SCENE.rows[0].length;
const HEIGHT = SCENE.rows.length;

/** Number of the first columns that hold only distant stars. They continue the sky on wide screens. */
const EDGE = 96;

/** Horizontal positions of the copies of the edge. */
const COPIES = [-2 * EDGE, -EDGE, WIDTH, WIDTH + EDGE];

/** Checks that a cell belongs to the falling star: the cells of its diagonal have close sums of coordinates. */
function isFalling(x: number, y: number): boolean {
  return x > 102 && x + y > 152 && x + y < 172;
}

/**
 * Returns the crosses of a part of the picture, one path for each color.
 *
 * - finds the cells of the part that have the letter of the color
 * - draws a cross in each cell
 * - leaves out the colors without crosses
 */
function drawPart(hasCell: (x: number, y: number) => boolean) {
  return Object.entries(SCENE.colors).flatMap(([mark, className]) => {
    const path = SCENE.rows
      .flatMap((row, y) =>
        Array.from(row, (cell, x) =>
          cell === mark && hasCell(x, y)
            ? `M${(x - ARM).toFixed(2)} ${(y - ARM).toFixed(2)}l.64 .64m0-.64l-.64 .64`
            : "",
        ),
      )
      .join("");
    return path ? [<path key={mark} d={path} className={className} />] : [];
  });
}

/** Night sky of the first screen: a falling star that appears from its tail to its head, and distant stars. */
export function NightSky({ label }: { label: string }) {
  return (
    <svg
      viewBox={`-0.5 -0.5 ${WIDTH} ${HEIGHT}`}
      width={WIDTH}
      height={HEIGHT}
      role="img"
      aria-label={label}
      className="pointer-events-none absolute bottom-0 left-[calc(4rem-104*6px)] sm:left-[calc(60%-104*6px)] h-auto w-[calc(180*6px)] max-w-none overflow-visible fill-none lg:top-22 lg:bottom-auto lg:left-[calc(50%+6rem)] lg:w-360 lg:-translate-x-1/2"
      strokeWidth={0.29}
      strokeLinecap="round"
    >
      <g id="sky-edge">{drawPart((x, y) => x < EDGE && !isFalling(x, y))}</g>
      {drawPart((x, y) => x >= EDGE && !isFalling(x, y))}
      {COPIES.map((x) => (
        <use key={x} href="#sky-edge" x={x} />
      ))}
      <g className="animate-fall">{drawPart(isFalling)}</g>
    </svg>
  );
}
