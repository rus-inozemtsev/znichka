/** Styles that all buttons share. */
const BUTTON =
  "inline-flex shrink-0 items-center gap-2 rounded-control whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-foreground/30 disabled:cursor-default disabled:opacity-50";

/** Colors of the main button. */
const MAIN =
  "bg-foreground font-semibold text-background hover:bg-foreground/80";

/** Size of a button on a working screen. */
const CONTROL = "h-control text-sm pointer-coarse:h-touch";

/** Styles of the main button on the dark first screen. */
export const BRAND_BUTTON = `${BUTTON} bg-brand-ground-text px-4 py-2 text-base font-semibold text-brand-ground hover:bg-brand-ground-text/85`;

/** Styles of the main button of a page. */
export const PRIMARY_BUTTON = `${BUTTON} ${MAIN} px-4 py-2 text-base`;

/** Styles of the main button of a working screen. */
export const ACTION_BUTTON = `${BUTTON} ${MAIN} ${CONTROL} px-3`;

/** Styles of a secondary button of a working screen. */
export const QUIET_BUTTON = `${BUTTON} ${CONTROL} px-2.5 font-medium hover:bg-hover`;

/** Styles that all links share. */
const LINK =
  "border-b border-foreground/25 outline-none focus-visible:rounded-xs focus-visible:border-foreground focus-visible:ring-3 focus-visible:ring-foreground/30";

/** Styles of a link in a text. */
export const TEXT_BUTTON = `${LINK} text-base hover:border-foreground`;

/** Styles of a link of the landing page, of the legal pages and of the "not found" page. */
export const BRAND_LINK = `${LINK} text-base hover:border-brand-text`;

/** Styles of a small link in the header of a working screen. */
export const HEADER_LINK = `${LINK} text-sm hover:border-foreground`;

/** Styles of a panel with the content of a working screen. */
export const PANEL =
  "w-full overflow-hidden rounded-panel border bg-surface text-sm";

/** Styles of a bar with buttons inside a panel. */
export const PANEL_BAR =
  "flex flex-wrap items-center gap-2 border-t border-line p-2";

/** Styles of the name of a key. */
export const KEY =
  "rounded-md border border-line bg-surface px-1.5 py-0.5 font-sans text-xs font-medium whitespace-nowrap text-foreground";

/** Styles of an item of a menu. */
export const MENU_ITEM =
  "block w-full rounded-control px-3 py-1.5 pointer-coarse:py-2.5 text-left outline-none hover:bg-hover focus-visible:bg-hover";

/** Styles of the name of a language. */
export const LANGUAGE_LINK =
  "border-b border-transparent text-muted outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-foreground/30 aria-[current=page]:border-foreground aria-[current=page]:text-foreground aria-[current=true]:border-foreground aria-[current=true]:text-foreground";

/** Styles that extend the area of a small control on a touch screen. */
export const TOUCH_AREA =
  "relative before:absolute before:-inset-x-3.5 before:-inset-y-2.5 not-pointer-coarse:before:hidden";

/** Styles of a message at the bottom of the window. */
export const NOTICE =
  "fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-40 flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-2 rounded-panel border border-line bg-surface py-1.5 pr-1.5 pl-4 text-sm shadow-lg";
