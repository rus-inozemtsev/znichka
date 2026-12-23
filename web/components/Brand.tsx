import { Star } from "@/components/Star";
import { StudioLink } from "@/components/StudioLink";
import type { Locale } from "@/lib/locales";

/** Properties of the brand. */
interface BrandProps {
  locale: Locale;
  /** Address that the mark opens. Without it the mark is not a link. */
  href?: string;
}

/** Mark and name of the product with a link to the studio. */
export function Brand({ locale, href }: BrandProps) {
  const Mark = href ? "a" : "span";
  return (
    <span className="inline-flex items-center gap-2">
      <Mark
        href={href}
        className="inline-flex items-center gap-2.5 font-heading text-xl font-semibold tracking-tight"
      >
        <Star className="size-8" />
        znichka
      </Mark>
      <StudioLink locale={locale} />
    </span>
  );
}
