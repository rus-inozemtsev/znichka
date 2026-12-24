/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 * @see https://nextjs.org/docs/app/api-reference/functions/redirect
 */
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { InstallTips } from "@/components/InstallTips";
import { NewNote } from "@/components/NewNote";
import { SIGNED_IN_SCRIPT } from "@/lib/document-marks";
import { authPageUrl } from "@/lib/env";
import { messages } from "@/lib/messages";
import { getAccount } from "@/lib/session";
import { getAppLocale } from "@/lib/visitor-locale";

export async function generateMetadata(): Promise<Metadata> {
  const { composer } = messages[await getAppLocale()];
  return { title: `${composer.heading} — Znichka` };
}

/** Form of a new note. Visitors without a session go to the sign-in. */
export default async function Page() {
  const locale = await getAppLocale();
  const account = await getAccount();
  if (!account) {
    redirect(authPageUrl("/sign-in", locale));
  }
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SIGNED_IN_SCRIPT }} />
      <NewNote
        locale={locale}
        header={<AppHeader locale={locale} account={account} />}
      />
      <InstallTips locale={locale} />
    </>
  );
}
