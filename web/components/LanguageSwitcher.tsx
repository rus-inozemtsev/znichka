/**
 * @see https://nextjs.org/docs/app/api-reference/components/link
 */
import Link from "next/link";
import { LOCALES, type Locale, type LocalePaths } from "@/lib/locales";
import { LANGUAGE_LINK, TOUCH_AREA } from "@/lib/styles";

/** Links to the page in each language. */
export function LanguageSwitcher({
  current,
  label,
  paths = LOCALES,
}: {
  current: Locale;
  label: string;
  paths?: LocalePaths;
}) {
  return (
    <nav aria-label={label} className="flex justify-end gap-3">
      {Object.entries(paths).map(([locale, path]) => (
        <Link
          key={locale}
          href={path}
          hrefLang={locale}
          aria-current={locale === current ? "page" : undefined}
          className={`${TOUCH_AREA} ${LANGUAGE_LINK}`}
        >
          {locale}
        </Link>
      ))}
    </nav>
  );
}
