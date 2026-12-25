import { Star } from "@/components/Star";
import { StudioLink } from "@/components/StudioLink";
import type { Locale } from "@/lib/locales";

/** Properties of the brand. */
interface BrandProps {
  locale: Locale;
  /** Address that the mark opens. Without it the mark is not a link. */
  href?: string;
  /** Opens the links in a new tab. */
  isNewTab?: boolean;
}

/** Mark and name of the product with a link to the studio. */
export function Brand({ locale, href, isNewTab }: BrandProps) {
  const Mark = href ? "a" : "span";
  return (
    <span className="inline-flex items-center gap-2">
      <Mark
        href={href}
        target={href && isNewTab ? "_blank" : undefined}
        className="inline-flex h-10 items-center gap-2.5 text-xl font-semibold tracking-tight pointer-coarse:h-touch"
      >
        <Star className="size-8 text-brand-text" />
        Znichka
      </Mark>
      <StudioLink locale={locale} isNewTab={isNewTab} />
    </span>
  );
}
