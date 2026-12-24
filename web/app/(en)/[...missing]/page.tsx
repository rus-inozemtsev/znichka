/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments
 * @see https://nextjs.org/docs/app/api-reference/functions/not-found
 */
import { notFound } from "next/navigation";

/** Shows the "not found" page in the language of the address. */
export default function Page() {
  notFound();
}
