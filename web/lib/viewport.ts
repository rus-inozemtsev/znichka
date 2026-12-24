/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-viewport
 */
import type { Viewport } from "next";

/** Background color of the pages, the application and its icon while it starts. */
export const THEME_COLOR = "#fff7ed";

/** Color of the browser interface around the pages. */
export const viewport: Viewport = { themeColor: THEME_COLOR };

/** Settings of the application, which takes the whole screen of a phone. */
export const appViewport: Viewport = {
  themeColor: THEME_COLOR,
  viewportFit: "cover",
};

/** Color of the browser interface around the landing page: the color of its first screen. */
export const landingViewport: Viewport = { themeColor: "#1e1a4d" };
