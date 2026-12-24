/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/route
 * @see https://nextjs.org/docs/app/api-reference/functions/redirect
 */
import { redirect } from "next/navigation";
import { APP_PATH } from "@/lib/app-links";
import { authPageUrl } from "@/lib/env";
import { getAccount } from "@/lib/session";
import { getAppLocale } from "@/lib/visitor-locale";

/** Opens the application for a signed-in visitor and the registration for the others. */
export async function GET() {
  redirect(
    (await getAccount())
      ? APP_PATH
      : authPageUrl("/sign-up", await getAppLocale()),
  );
}
