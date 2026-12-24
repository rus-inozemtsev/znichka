import { Landing } from "@/components/Landing";
import type { Locale } from "@/lib/locales";
import { getAccount } from "@/lib/session";

/** Landing page that is also open to signed-in visitors. */
export async function AboutPage({ locale }: { locale: Locale }) {
  const account = await getAccount();
  return <Landing locale={locale} isSignedIn={account !== null} />;
}
