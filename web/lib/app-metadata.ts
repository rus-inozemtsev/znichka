/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata#applewebapp
 */
import type { Metadata } from "next";

/** Metadata of all screens of the application. */
export const appMetadata: Metadata = {
  robots: { index: false },
  appleWebApp: { title: "Znichka" },
};
