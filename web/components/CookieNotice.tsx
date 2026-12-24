import { CloseCookieNotice } from "@/components/CloseCookieNotice";
import { legalPaths } from "@/lib/legal";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/**
 * Message about cookies over the page.
 *
 * - shows the text with a link to the privacy policy and the close button
 * - stays hidden after the visitor closes it
 */
export function CookieNotice({ locale }: { locale: Locale }) {
  const { cookies: texts } = messages[locale];
  return (
    <aside
      aria-label={texts.title}
      className="fixed inset-x-4 bottom-4 z-30 flex flex-col items-start gap-3 rounded-panel border border-line bg-background p-4 text-base shadow-lg sm:left-auto sm:max-w-sm cookie-notice-closed:hidden"
    >
      <p className="leading-snug">
        {texts.text}{" "}
        <a
          href={legalPaths("privacy")[locale]}
          target="_blank"
          className="border-b border-foreground/25 hover:border-foreground"
        >
          {texts.more}
        </a>
      </p>
      <CloseCookieNotice label={texts.close} />
    </aside>
  );
}
