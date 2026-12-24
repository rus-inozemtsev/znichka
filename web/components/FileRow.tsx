import type { ReactNode } from "react";

/** Properties of the row. */
interface FileRowProps {
  name: string;
  /** Size and state of the file. */
  details: string;
  /** Button of the row. */
  children?: ReactNode;
}

/** Row of a file in a list. */
export function FileRow({ name, details, children }: FileRowProps) {
  return (
    <li className="flex min-h-12 items-center gap-3 py-1 pr-2 pl-4">
      <span className="min-w-0 flex-1 wrap-anywhere">{name}</span>
      <span className="shrink-0 text-sm text-muted tabular-nums">
        {details}
      </span>
      {children}
    </li>
  );
}
