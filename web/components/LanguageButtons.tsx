/**
 * @see https://nextjs.org/docs/app/getting-started/mutating-data
 */
import { LANGUAGE_LINK, TOUCH_AREA } from "@/lib/styles";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { setLanguage } from "@/lib/set-language";

/** Buttons that change the language of the application without a change of the address. */
export function LanguageButtons({ current }: { current: Locale }) {
  return (
    <form
      action={setLanguage}
      aria-label={messages[current].languages}
      className="flex gap-3 pointer-coarse:gap-7"
    >
      {Object.keys(LOCALES).map((locale) => (
        <button
          key={locale}
          name="language"
          value={locale}
          aria-current={locale === current}
          className={`${TOUCH_AREA} ${LANGUAGE_LINK}`}
        >
          {locale}
        </button>
      ))}
    </form>
  );
}
