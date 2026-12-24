/**
 * @see https://nextjs.org/docs/app/api-reference/components/image#src
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata#opengraph
 */
import socialBe from "@/images/social-be.png";
import socialEn from "@/images/social-en.png";
import socialRu from "@/images/social-ru.png";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** Pictures for link previews in each language. */
const IMAGES = { be: socialBe, en: socialEn, ru: socialRu };

/** Returns the picture for link previews in one language. */
export function socialImage(locale: Locale) {
  const { src, width, height } = IMAGES[locale];
  return { url: src, width, height, alt: messages[locale].title };
}
