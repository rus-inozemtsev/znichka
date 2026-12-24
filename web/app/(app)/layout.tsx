/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/layout
 */
import type { ReactNode } from "react";
import { Document } from "@/components/Document";
import { getVisitorLocale } from "@/lib/visitor-locale";

export { appMetadata as metadata } from "@/lib/app-metadata";
export { appViewport as viewport } from "@/lib/viewport";

export default async function Layout({ children }: { children: ReactNode }) {
  return <Document locale={await getVisitorLocale()}>{children}</Document>;
}
