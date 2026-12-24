import { CloseCookieNotice } from "@/components/CloseCookieNotice";
import { legalPaths } from "@/lib/legal";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { TEXT_BUTTON } from "@/lib/styles";

/**
 * Message about cookies.
 *
 * - stands at the end of the page on a narrow screen and lies over the page on a wide one
 * - shows the text with a link to the privacy policy and the close button
 * - stays hidden after the visitor closes it
 */
export function CookieNotice({ locale }: { locale: Locale }) {
  const { cookies: texts } = messages[locale];
  return (
    <aside
      aria-label={texts.title}
      className="mx-4 mb-[calc(1rem+env(safe-area-inset-bottom))] flex flex-col items-start gap-3 rounded-panel border border-line bg-background p-4 text-base sm:fixed sm:right-4 sm:bottom-4 sm:z-30 sm:m-0 sm:max-w-sm sm:shadow-lg cookie-notice-closed:hidden"
    >
      <p className="leading-snug">
        {texts.text}{" "}
        <a
          href={legalPaths("privacy")[locale]}
          target="_blank"
          className={TEXT_BUTTON}
        >
          {texts.more}
        </a>
      </p>
      <CloseCookieNotice label={texts.close} />
    </aside>
  );
}
