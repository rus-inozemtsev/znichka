/**
 * Pictures of the advantages as cross-stitch patterns.
 *
 * Every pattern has the same number of rows and columns. The letter X marks a cross of the main
 * color, the letter o marks a cross of the outline, and a dot marks an empty cell.
 */
export const ILLUSTRATIONS = {
  /** Note that falls apart into stitches. */
  once: [
    ".ooooooooooo.",
    ".o.........o.",
    ".o.XXXXXXX.o.",
    ".o.........o.",
    ".o.XXXXXXX.o.",
    ".o.........o.",
    ".o.XXXXX.X...",
    ".o......X..X.",
    ".o.XXX.X..X..",
    ".o....X.X...X",
    ".oo.X..X..X..",
    "...X..X..X...",
    ".....X.....X.",
  ],
  /** Key inside an address field. */
  key: [
    ".............",
    ".............",
    "..ooooooooo..",
    ".o.........o.",
    "o...........o",
    "o.XXX.......o",
    "o.X.XXXXXXX.o",
    "o.XXX..X.X..o",
    "o...........o",
    ".o.........o.",
    "..ooooooooo..",
    ".............",
    ".............",
  ],
  /** Pointer over a button. */
  button: [
    "ooooooooooooo",
    "o...........o",
    "o...........o",
    "o....X......o",
    "o....XX.....o",
    "o....XXX....o",
    "oooo.XXXX.ooo",
    ".....XXXXX...",
    ".....XXXXXX..",
    ".....XXX.....",
    ".....X.XX....",
    ".......XX....",
    ".............",
  ],
  /** Command sign from the keyboard. */
  keyboard: [
    ".ooo.....ooo.",
    "o...o...o...o",
    "o...o...o...o",
    "o...o...o...o",
    ".ooooooooooo.",
    "....oXXXo....",
    "....oX.Xo....",
    "....oXXXo....",
    ".ooooooooooo.",
    "o...o...o...o",
    "o...o...o...o",
    "o...o...o...o",
    ".ooo.....ooo.",
  ],
  /** Document with lines of text. */
  document: [
    ".ooooooo.....",
    ".o.....oo....",
    ".o.....o.o...",
    ".o.....o..o..",
    ".o.....ooooo.",
    ".o.........o.",
    ".o.XXXXXXX.o.",
    ".o.........o.",
    ".o.XXXXX...o.",
    ".o.........o.",
    ".o.XXXXXXX.o.",
    ".o.........o.",
    ".ooooooooooo.",
  ],
  /** Brackets of a program. */
  code: [
    ".............",
    ".............",
    ".......X.....",
    "..oo...X.oo..",
    ".oo....X..oo.",
    "oo....X....oo",
    "o.....X.....o",
    "oo....X....oo",
    ".oo..X....oo.",
    "..oo.X...oo..",
    ".....X.......",
    ".............",
    ".............",
  ],
  /** Feather. */
  light: [
    ".........ooo.",
    ".......oo..oo",
    "......o...o.o",
    ".....o...o..o",
    "....o...X..o.",
    "...o...X...o.",
    "...o..X..oo..",
    "...o.X..o....",
    "...oX.oo.....",
    "...Xoo.......",
    "..X..........",
    ".X...........",
    "X............",
  ],
  /** Lightning bolt with traces of speed. */
  fast: [
    ".......XXXX..",
    "......XXXX...",
    "oooo..XXX....",
    ".....XXX.....",
    "....XXXX.....",
    "oo..XXXXXXX..",
    "....XXXXXX...",
    "......XXX....",
    "ooo...XX.....",
    ".....XX......",
    ".....X.......",
    "....X........",
    ".............",
  ],
};

/** Name of a picture. */
export type IllustrationName = keyof typeof ILLUSTRATIONS;

/** Number of rows and columns of every pattern. */
export const GRID = 13;
