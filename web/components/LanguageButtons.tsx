/**
 * @see https://nextjs.org/docs/app/getting-started/mutating-data
 * @see https://react.dev/reference/react/startTransition
 * @see https://developer.mozilla.org/en-US/docs/Web/API/SubmitEvent/submitter
 */
"use client";

import { type SubmitEvent, startTransition } from "react";
import { LOCALES, type Locale } from "@/lib/locales";
import { setLanguage } from "@/lib/set-language";
import { LANGUAGE_LINK, TOUCH_AREA } from "@/lib/styles";

/**
 * Changes the language and keeps the page if the server is not available.
 *
 * - takes the language of the pressed button
 * - runs the server action
 */
function changeLanguage(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = new FormData(event.currentTarget, event.nativeEvent.submitter);
  startTransition(async () => {
    try {
      await setLanguage(form);
    } catch (error) {
      console.error("Failed to change the language:", error);
    }
  });
}

/** Properties of the buttons. */
interface LanguageButtonsProps {
  current: Locale;
  label: string;
  /** Keeps the distance between the names on a touch screen, as in the header of the website. */
  isCompact?: boolean;
}

/** Buttons that change the language of the application without a change of the address. */
export function LanguageButtons({
  current,
  label,
  isCompact = false,
}: LanguageButtonsProps) {
  return (
    <form
      action={setLanguage}
      onSubmit={changeLanguage}
      aria-label={label}
      className={`flex gap-3 ${isCompact ? "" : "pointer-coarse:gap-7"}`}
    >
      {Object.keys(LOCALES).map((locale) => (
        <button
          key={locale}
          name="language"
          value={locale}
          aria-current={locale === current}
          className={`${isCompact ? "" : TOUCH_AREA} ${LANGUAGE_LINK}`}
        >
          {locale}
        </button>
      ))}
    </form>
  );
}
