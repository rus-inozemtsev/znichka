import type { ReactNode } from "react";
import { Footer, type FooterProps } from "@/components/Footer";

/** Frame of a page with a narrow column and the footer. */
export function PageFrame({
  children,
  ...footer
}: FooterProps & { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-3xl flex-col gap-14 px-6 py-6">
      {children}
      <Footer {...footer} />
    </div>
  );
}
