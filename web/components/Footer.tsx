import { ABOUT_PATHS } from "@/lib/about";
import { DOWNLOAD_URL } from "@/lib/download";
import { legalLinks } from "@/lib/legal";
import type { Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";

/** GitHub account with the source code of all products. */
const GITHUB_URL = "https://github.com/rus-inozemtsev";

/** Year when the product appeared. */
const START_YEAR = 2026;

/** Styles of a footer link. */
const LINK =
  "border-b border-foreground/25 outline-none hover:border-foreground hover:text-foreground focus-visible:rounded-xs focus-visible:border-foreground focus-visible:ring-3 focus-visible:ring-foreground/30";

/** Properties of the footer. */
export interface FooterProps {
  locale: Locale;
  /** Opens the links in a new tab, so that the page keeps its state. */
  isNewTab?: boolean;
}

/** Returns the years from the appearance of the product to the current one. */
function getYears(): string {
  const year = new Date().getFullYear();
  return year > START_YEAR ? `${START_YEAR}–${year}` : `${START_YEAR}`;
}

/**
 * Footer of the website in one language.
 *
 * - shows the title of the product with a link to the page about it
 * - shows links to the Mac app, to the legal pages and to the GitHub account
 * - shows the years of the product
 */
export function Footer({ locale, isNewTab }: FooterProps) {
  const target = isNewTab ? "_blank" : undefined;
  const links = [...legalLinks(locale), { title: "GitHub", path: GITHUB_URL }];
  return (
    <footer className="flex flex-col gap-x-5 gap-y-3 text-base text-muted sm:flex-row sm:flex-wrap sm:items-baseline">
      <p className="sm:mr-auto">
        <a href={ABOUT_PATHS[locale]} target={target} className={LINK}>
          {messages[locale].title}
        </a>
      </p>
      <nav className="flex flex-col items-start gap-3 sm:flex-row sm:gap-5">
        <a href={DOWNLOAD_URL} className={`hidden sm:inline ${LINK}`}>
          {messages[locale].download}
        </a>
        {links.map(({ title, path }) => (
          <a key={path} href={path} target={target} className={LINK}>
            {title}
          </a>
        ))}
      </nav>
      <p>{getYears()}</p>
    </footer>
  );
}
