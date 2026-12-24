import { AppMenu } from "@/components/AppMenu";
import { Brand } from "@/components/Brand";
import { PageHeader } from "@/components/PageHeader";
import { DOWNLOAD_URL } from "@/lib/download";
import { LOCALES, type Locale } from "@/lib/locales";
import { messages } from "@/lib/messages";
import { HEADER_LINK } from "@/lib/styles";

/** Header of the application: the brand, the Mac app and the menu. */
export function AppHeader({ locale }: { locale: Locale }) {
  return (
    <PageHeader
      brand={<Brand locale={locale} href={LOCALES[locale]} isNewTab />}
    >
      <a href={DOWNLOAD_URL} className={`hidden sm:inline ${HEADER_LINK}`}>
        {messages[locale].download}
      </a>
      <AppMenu locale={locale} />
    </PageHeader>
  );
}
