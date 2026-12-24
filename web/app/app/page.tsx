/**
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 * @see https://nextjs.org/docs/app/api-reference/functions/redirect
 */
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { Composer } from "@/components/Composer";
import { KeysDialog } from "@/components/KeysDialog";
import { PageFrame } from "@/components/PageFrame";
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
  const { composer, copy } = messages[locale];
  return (
    <PageFrame locale={locale} isNewTab>
      <script dangerouslySetInnerHTML={{ __html: SIGNED_IN_SCRIPT }} />
      <AppHeader locale={locale} account={account} />
      <main className="mx-auto flex w-full max-w-text flex-1 flex-col gap-4">
        <Composer locale={locale} texts={composer} copyTexts={copy} />
      </main>
      <KeysDialog texts={composer} />
    </PageFrame>
  );
}
