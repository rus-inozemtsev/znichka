/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-static-params
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams
 */
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Document } from "@/components/Document";
import { isLocale, LOCALES } from "@/lib/locales";

export { appMetadata as metadata } from "@/lib/app-metadata";
export { appViewport as viewport } from "@/lib/viewport";

export const dynamicParams = false;

export const generateStaticParams = () =>
  Object.keys(LOCALES).map((locale) => ({ locale }));

/** Properties of the layout. */
interface LayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function Layout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  return <Document locale={locale}>{children}</Document>;
}
