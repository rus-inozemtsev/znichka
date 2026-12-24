import type { ReactNode } from "react";
import { Footer, type FooterProps } from "@/components/Footer";

/** Frame of a page with the footer. */
export function PageFrame({
  children,
  ...footer
}: FooterProps & { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-5xl flex-col gap-10 px-5 py-5 sm:gap-14 sm:px-6 sm:py-6">
      {children}
      <Footer {...footer} />
    </div>
  );
}
