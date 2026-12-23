import type { Locale } from "@/lib/locales";

/** Addresses of the site of the studio in each language. */
const STUDIO_URLS: Record<Locale, string> = {
  en: "https://plotno.by",
  be: "https://plotno.by/be",
  ru: "https://plotno.by/ru",
};

/** Properties of the caption. */
interface StudioLinkProps {
  locale: Locale;
  /** Opens the link in a new tab. */
  isNewTab?: boolean;
}

/** Caption with a link to the site of the studio in the same language. */
export function StudioLink({ locale, isNewTab }: StudioLinkProps) {
  return (
    <a
      href={STUDIO_URLS[locale]}
      target={isNewTab ? "_blank" : undefined}
      className="group -mx-3 -mt-2 -mb-3.5 px-3 py-4 text-xs leading-none text-muted hover:text-foreground"
    >
      by{" "}
      <span className="border-b border-foreground/25 group-hover:border-foreground">
        plotno
      </span>
    </a>
  );
}
