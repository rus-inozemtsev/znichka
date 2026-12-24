/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-viewport
 */
import type { Viewport } from "next";
import { getAccount } from "@/lib/session";

/** Color of the browser interface around the pages. */
export const viewport: Viewport = { themeColor: "#fff7ed" };

/** Color of the browser interface around the landing page: the color of its first screen. */
export const landingViewport: Viewport = { themeColor: "#1e1a4d" };

/** Returns the color of the browser interface around the home page: the landing page, or the form of a note for a signed-in visitor. */
export async function homeViewport(): Promise<Viewport> {
  return (await getAccount()) ? viewport : landingViewport;
}
