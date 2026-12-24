/**
 * @see https://nextjs.org/docs/app/api-reference/components/font#local-fonts
 * @see https://nextjs.org/docs/app/guides/preventing-flash-before-hydration
 */
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { CookieNotice } from "@/components/CookieNotice";
import { DOCUMENT_MARKS_SCRIPT } from "@/lib/document-marks";
import type { Locale } from "@/lib/locales";
import "@/app/globals.css";

const commissioner = localFont({
  src: "../fonts/commissioner.woff2",
  variable: "--font-commissioner",
  weight: "400 700",
  style: "oblique 0deg 12deg",
  display: "swap",
});

/**
 * HTML document in one language.
 *
 * - marks the document before the first paint
 * - shows the page and the cookie notice
 */
export function Document({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html
      lang={locale}
      data-product="znichka"
      className={`${commissioner.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: DOCUMENT_MARKS_SCRIPT }} />
      </head>
      <body>
        {children}
        <CookieNotice locale={locale} />
      </body>
    </html>
  );
}
