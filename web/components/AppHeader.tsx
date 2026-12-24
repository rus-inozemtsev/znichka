import { AppMenu } from "@/components/AppMenu";
import { Brand } from "@/components/Brand";
import { DOWNLOAD_URL } from "@/lib/download";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { HEADER_LINK } from "@/lib/styles";

/** Header of the application: the brand, the Mac app and the menu. */
export function AppHeader({ locale }: { locale: Locale }) {
  return (
    <header className="flex min-h-10 flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-6">
      <span className="mr-auto">
        <Brand locale={locale} href={LOCALES[locale]} isNewTab />
      </span>
      <a href={DOWNLOAD_URL} className={`hidden sm:inline ${HEADER_LINK}`}>
        {messages[locale].download}
      </a>
      <AppMenu locale={locale} />
    </header>
  );
}
