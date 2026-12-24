/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-static-params
 */
import { LegalPage } from "@/components/LegalPage";
import { legalSlugs } from "@/lib/legal";
import { legalMetadata } from "@/lib/metadata";

export { legalSlugs as generateStaticParams };

/** Properties of the page. */
interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  return legalMetadata("be", (await params).slug);
}

export default async function Page({ params }: PageProps) {
  return <LegalPage locale="be" slug={(await params).slug} />;
}
