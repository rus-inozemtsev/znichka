/**
 * @see https://tailwindcss.com/docs/responsive-design
 */
import { Brand } from "@/components/Brand";
import { PageHeader } from "@/components/PageHeader";
import { Footer } from "@/components/Footer";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Star } from "@/components/Star";
import { ABOUT_PATHS } from "@/lib/about";
import { DOWNLOAD_URL } from "@/lib/download";
import { authPageUrl } from "@/lib/env";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { PRIMARY_BUTTON, TEXT_BUTTON } from "@/lib/styles";

/** Properties of the landing page. */
interface LandingProps {
  locale: Locale;
  /** Leads to the form of a new note instead of the sign-in. */
  isSignedIn?: boolean;
}

/** Page about the product. */
export function Landing({ locale, isSignedIn }: LandingProps) {
  const texts = messages[locale];
  const startUrl = isSignedIn
    ? LOCALES[locale]
    : authPageUrl("/sign-up", locale);
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-page flex-col px-gutter py-6">
      <PageHeader brand={<Brand locale={locale} href={LOCALES[locale]} />}>
        <LanguageSwitcher
          current={locale}
          label={texts.languages}
          paths={isSignedIn ? ABOUT_PATHS : LOCALES}
        />
        {!isSignedIn && (
          <a href={authPageUrl("/sign-in", locale)} className={TEXT_BUTTON}>
            {texts.signIn}
          </a>
        )}
      </PageHeader>
      <main className="flex flex-1 flex-col justify-center gap-16 py-10 sm:py-16">
        <section className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-4xl leading-tight text-balance sm:text-5xl sm:leading-tight">
              {texts.headline}
            </h1>
            <p className="max-w-xl text-xl">{texts.lead}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={startUrl} className={PRIMARY_BUTTON}>
                {isSignedIn ? texts.composer.another : texts.start}
              </a>
              <a
                href={DOWNLOAD_URL}
                className={`hidden sm:inline ${TEXT_BUTTON}`}
              >
                {texts.download}
              </a>
            </div>
          </div>
          <Star
            className="order-first size-32 md:order-none md:size-72"
            label={texts.ornament}
            isAnimated
          />
        </section>
        <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {texts.features.map(({ title, text }) => (
            <li key={title} className="border-t border-line pt-4">
              <h2 className="text-xl">{title}</h2>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ul>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
