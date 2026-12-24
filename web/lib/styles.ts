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

/** Styles of the name of a language. */
export const LANGUAGE_LINK =
  "border-b border-transparent text-muted outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-foreground/30 aria-[current=page]:border-foreground aria-[current=page]:text-foreground aria-[current=true]:border-foreground aria-[current=true]:text-foreground";

/** Styles that extend the area of a small control on a touch screen. */
export const TOUCH_AREA =
  "relative before:absolute before:-inset-x-3.5 before:-inset-y-2.5 not-pointer-coarse:before:hidden";

/** Styles of a message at the bottom of the window. */
export const NOTICE =
  "ui-notice fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2";
