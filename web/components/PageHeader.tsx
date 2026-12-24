import type { ReactNode } from "react";

/** Header of a page: the brand on the left and the navigation on the right. */
export function PageHeader({
  brand,
  children,
}: {
  brand: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="flex min-h-10 flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-6">
      <span className="mr-auto">{brand}</span>
      {children}
    </header>
  );
}
