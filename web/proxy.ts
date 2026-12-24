/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/proxy
 * @see https://nextjs.org/docs/app/api-reference/functions/next-response
 */
import { type NextRequest, NextResponse } from "next/server";
import { apiUrl, publicUrl } from "@/lib/env";
import {
  LANGUAGE_COOKIE,
  LANGUAGE_PARAMETER,
  languageCookie,
} from "@/lib/language";
import { isLocale } from "@/lib/locales";

/**
 * Moves the language of the landing page from the address to the cookie.
 *
 * - keeps the language that the visitor has already chosen
 * - opens the same address without the language
 */
function moveLanguage(request: NextRequest, language: string): NextResponse {
  const url = new URL(request.nextUrl.pathname, publicUrl());
  url.search = request.nextUrl.search;
  url.searchParams.delete(LANGUAGE_PARAMETER);
  const response = NextResponse.redirect(url);
  if (isLocale(language) && !request.cookies.has(LANGUAGE_COOKIE)) {
    response.cookies.set(languageCookie(language));
  }
  return response;
}

/**
 * Prepares a request before the pages.
 *
 * - forwards requests of the API to the Znichka API with the same path and query
 * - takes the language out of the addresses of the application
 */
export function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  if (pathname.startsWith("/api/")) {
    return NextResponse.rewrite(apiUrl(`${pathname}${search}`));
  }
  const language = searchParams.get(LANGUAGE_PARAMETER);
  return language === null
    ? NextResponse.next()
    : moveLanguage(request, language);
}

export const config = { matcher: ["/api/:path*", "/app/:path*"] };
