/**
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/route-groups
 */
import type { ReactNode } from "react";
import { Analytics } from "@/components/Analytics";
import { Document } from "@/components/Document";

export { viewport } from "@/lib/viewport";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <Document locale="ru">
      {children}
      <Analytics />
    </Document>
  );
}
