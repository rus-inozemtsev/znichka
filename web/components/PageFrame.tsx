import type { ReactNode } from "react";
import { Footer, type FooterProps } from "@/components/Footer";

/** Frame of a page with the footer. */
export function PageFrame({
  children,
  ...footer
}: FooterProps & { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-page flex-col gap-10 px-gutter py-6 sm:gap-16">
      {children}
      <Footer {...footer} />
    </div>
  );
}
