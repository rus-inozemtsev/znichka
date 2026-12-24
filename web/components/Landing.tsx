/**
 * @see https://tailwindcss.com/docs/responsive-design
 */
import { Footer } from "@/components/Footer";
import { Features } from "@/components/Features";
import { Illustration } from "@/components/Illustration";
import { SiteHeader } from "@/components/SiteHeader";
import { Scenery } from "@/components/Scenery";
import { ABOUT_PATHS } from "@/lib/about";
import { DOWNLOAD_URL } from "@/lib/download";
import { authPageUrl } from "@/lib/env";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { BRAND_BUTTON, BRAND_LINK } from "@/lib/styles";

/** Number of the advantages before the main one. */
const LEADING_COUNT = 5;

/** Properties of the landing page. */
interface LandingProps {
  locale: Locale;
  /** Leads to the form of a new note instead of the sign-in. */
  isSignedIn?: boolean;
}

/** Page about the product. */
export function Landing({ locale, isSignedIn }: LandingProps) {
  const texts = messages[locale];
  const [main, ...rest] = texts.features.slice(LEADING_COUNT);
  const startUrl = isSignedIn
    ? LOCALES[locale]
    : authPageUrl("/sign-up", locale);
  return (
    <div className="flex min-h-svh flex-col">
      <div className="on-ground absolute inset-x-0 top-0 z-10 mx-auto w-full max-w-page px-gutter pt-6">
        <SiteHeader
          locale={locale}
          paths={isSignedIn ? ABOUT_PATHS : LOCALES}
        />
      </div>
      <main className="flex-1 [--cell:5px] sm:[--cell:6px] lg:[--cell:8px]">
        <section className="on-ground relative overflow-hidden bg-brand-ground">
          <Scenery label={texts.ornament} />
          <div className="relative mx-auto flex w-full max-w-page flex-col items-start px-gutter pt-32 pb-[calc(78*var(--cell))] lg:h-214 lg:pt-36 lg:pb-0">
            <h1 className="max-w-xl text-4xl leading-tight text-balance sm:text-5xl sm:leading-tight">
              {texts.headline}
            </h1>
            <p className="mt-4 max-w-xl text-xl text-muted">{texts.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={startUrl} className={BRAND_BUTTON}>
                {isSignedIn ? texts.composer.another : texts.start}
              </a>
              <a
                href={DOWNLOAD_URL}
                className={`hidden sm:inline ${BRAND_LINK}`}
              >
                {texts.download}
              </a>
            </div>
          </div>
        </section>
        <div className="mx-auto grid w-full max-w-page gap-x-20 gap-y-16 px-gutter py-16 lg:grid-cols-[5fr_6fr] lg:pt-20 lg:pb-24">
          <Features features={texts.features.slice(0, LEADING_COUNT)} />
          <div className="flex flex-col gap-16 lg:-mt-4">
            <section>
              <Illustration name={main.illustration} className="w-63 lg:w-72" />
              <h2 className="mt-6 text-3xl">{main.title}</h2>
              <p className="mt-2 text-xl">{main.text}</p>
            </section>
            <Features features={rest} />
          </div>
        </div>
      </main>
      <div className="mx-auto w-full max-w-page px-gutter pb-6">
        <Footer locale={locale} />
      </div>
    </div>
  );
}
