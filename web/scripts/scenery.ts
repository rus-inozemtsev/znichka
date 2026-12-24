/**
 * Draws the scenery of the landing page: the glow above the horizon and the land below it.
 *
 * @see https://bun.com/docs/runtime/file-io
 * @see https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/path
 * @see https://tailwindcss.com/docs/colors
 */

/** Number of columns after which the pictures repeat. */
const WIDTH = 240;

/** Size of a cell in the units of the pictures. */
const CELL = 10;

/** Colors of the Tailwind palette from the theme file of the package. */
const PALETTE = await Bun.file(
  Bun.resolveSync("tailwindcss/theme.css", import.meta.dir),
).text();

/** Order in which the cells of a square get their stitches as the density grows. */
const ORDER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/** Layer of the land. */
interface Layer {
  color: string;
  /** Row of the upper edge in a column. */
  edge: (x: number) => number;
}

/** Returns the value of a color of the palette. */
function findColor(name: string): string {
  const value = PALETTE.match(new RegExp(`--color-${name}: ([^;]+);`))?.[1];
  if (!value) {
    throw new Error(`There is no color ${name}`);
  }
  return value;
}

/** Returns a wave that fits the width of the picture a whole number of times. */
function wave(x: number, count: number, shift: number): number {
  return Math.sin((x / WIDTH) * count * 2 * Math.PI + shift);
}

/** Returns the height of the fir trees in a column: narrow triangles of different sizes. */
function drawTrees(x: number): number {
  const size = [7, 5, 8, 6, 4][Math.floor(x / 8) % 5];
  const distance = Math.abs((x % 8) - [4, 3, 4, 5, 3][Math.floor(x / 8) % 5]);
  const hasTree = wave(x - (x % 8), 3, 1.2) + wave(x - (x % 8), 7, 0) > -1.2;
  return hasTree ? Math.max(0, size - distance * 2) : 0;
}

/** Checks that a cell has a stitch when a share of all cells is stitched. */
function hasStitch(x: number, y: number, density: number): boolean {
  return (ORDER[y % 4][x % 4] + 0.5) / 16 < density;
}

/** Returns the path of a cross in a cell. */
function drawCross(x: number, y: number): string {
  return `M${x * CELL + 2} ${y * CELL + 2}l6 6m0-6l-6 6`;
}

/** Returns the crosses of one color in the cells that a condition selects. */
function drawCrosses(
  height: number,
  color: string,
  isStitched: (x: number, y: number) => boolean,
): string {
  let path = "";
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < WIDTH; x++) {
      if (isStitched(x, y)) {
        path += drawCross(x, y);
      }
    }
  }
  return path && `<path d="${path}" stroke="${findColor(color)}"/>`;
}

/** Returns the area below the edge of a layer. */
function fillLayer({ color, edge }: Layer, height: number): string {
  let path = `M0 ${height * CELL}`;
  for (let x = 0; x < WIDTH; x++) {
    path += `V${Math.round(edge(x)) * CELL}h${CELL}`;
  }
  return `<path d="${path}V${height * CELL}z" fill="${findColor(color)}"/>`;
}

/** Saves a picture. */
async function save(name: string, height: number, body: string) {
  const size = `width="${WIDTH * CELL}" height="${height * CELL}"`;
  await Bun.write(
    `${import.meta.dir}/../images/${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" ${size} viewBox="0 0 ${WIDTH * CELL} ${height * CELL}" fill="none" stroke-width="2.9" stroke-linecap="round">${body}</svg>\n`,
  );
}

/** Layers of the land from the horizon to the foreground. */
const LAND: Layer[] = [
  {
    color: "emerald-950",
    edge: (x) =>
      11 + 1.6 * wave(x, 2, 2.2) + 0.8 * wave(x, 5, 0) - drawTrees(x),
  },
  {
    color: "lime-950",
    edge: (x) => 19 + 2.4 * wave(x, 1, 3.4) + 1.2 * wave(x, 4, 0.5),
  },
  {
    color: "stone-800",
    edge: (x) => 25 + 2.6 * wave(x, 1, 0.6) + 1.2 * wave(x, 3, 2),
  },
  {
    color: "stone-500",
    edge: (x) => 31 + 2.4 * wave(x, 1, 4.4) + 1.2 * wave(x, 4, 3),
  },
  {
    color: "stone-300",
    edge: (x) => 36 + 2.4 * wave(x, 2, 1.4) + wave(x, 3, 4),
  },
  {
    color: "orange-50",
    edge: (x) => 42 + 2.4 * wave(x, 1, 5.2) + 1.2 * wave(x, 4, 2),
  },
];

/** Number of rows of the land. */
const LAND_HEIGHT = 47;

/** Number of rows above an edge in which the stitches of the layer become thinner. */
const FADE = 6;

/**
 * Returns the picture of layers, each of which covers the previous one.
 *
 * - fills the area below the edge of a layer
 * - adds stitches of the next layer that become thinner with the distance from its edge
 */
function drawLayers(layers: Layer[], height: number, fade: number): string {
  return layers
    .map((layer, index) => {
      const next = layers[index + 1];
      const stitches =
        next &&
        drawCrosses(height, next.color, (x, y) => {
          const distance = Math.round(next.edge(x)) - y;
          const isInside = y > Math.round(layer.edge(x)) && distance > 0;
          return isInside && hasStitch(x, y, 0.85 - distance / fade);
        });
      return fillLayer(layer, height) + (stitches ?? "");
    })
    .join("");
}

await save("land", LAND_HEIGHT, drawLayers(LAND, LAND_HEIGHT, FADE));

/** Colors of the glow from the top to the horizon. */
const GLOW = [
  "indigo-900",
  "indigo-800",
  "indigo-400",
  "indigo-300",
  "orange-200",
];

/** Number of rows of the glow. */
const GLOW_HEIGHT = 22;

await save(
  "glow",
  GLOW_HEIGHT,
  GLOW.map((color, index) =>
    drawCrosses(GLOW_HEIGHT, color, (x, y) => {
      const height = y + 1.5 * wave(x, 3, 1) + wave(x, 7, 0);
      const level = (height / GLOW_HEIGHT) * GLOW.length;
      const isUpper = hasStitch(x + 2, y + 1, level % 1);
      const nearest = Math.floor(level) + (isUpper ? 0 : -1);
      return nearest === index && hasStitch(x, y, 0.12 + height / 40);
    }),
  ).join(""),
);
