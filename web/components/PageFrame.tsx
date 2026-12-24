import type { ReactNode } from "react";
import { Footer, type FooterProps } from "@/components/Footer";

/** Frame of a page with the footer. */
export function PageFrame({
  children,
  ...footer
}: FooterProps & { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-page flex-col gap-16 pt-[calc(1.5rem+env(safe-area-inset-top))] pr-[max(var(--spacing-gutter),env(safe-area-inset-right))] pb-[calc(1.5rem+env(safe-area-inset-bottom))] pl-[max(var(--spacing-gutter),env(safe-area-inset-left))]">
      {children}
      <Footer {...footer} />
    </div>
  );
}
