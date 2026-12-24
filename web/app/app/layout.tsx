/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/layout
 */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Document } from "@/components/Document";
import { getAppLocale } from "@/lib/visitor-locale";

export { viewport } from "@/lib/viewport";

export const metadata: Metadata = { robots: { index: false } };

export default async function Layout({ children }: { children: ReactNode }) {
  return <Document locale={await getAppLocale()}>{children}</Document>;
}
