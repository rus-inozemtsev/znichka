import { Composer } from "@/components/Composer";
import { Landing } from "@/components/Landing";
import { PageFrame } from "@/components/PageFrame";
import { accountUrl } from "@/lib/env";
import type { Locale } from "@/lib/locales";
import { getAccount } from "@/lib/session";

/** Home page: the form of a new note for a signed-in visitor, or the landing page. */
export async function HomePage({ locale }: { locale: Locale }) {
  const account = await getAccount();
  if (!account) {
    return <Landing locale={locale} />;
  }
  return (
    <PageFrame locale={locale} isNewTab>
      <Composer
        locale={locale}
        account={account}
        accountUrl={accountUrl(locale)}
      />
    </PageFrame>
  );
}
