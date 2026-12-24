import type { ReactNode } from "react";
import { Star } from "@/components/Star";

/** Properties of the card. */
interface ReaderCardProps {
  title: string;
  text: string;
  children?: ReactNode;
}

/** Card in the middle of the page with one message and its button. */
export function ReaderCard({ title, text, children }: ReaderCardProps) {
  return (
    <section className="m-auto flex w-full max-w-dialog flex-col items-center gap-3 text-center text-pretty">
      <Star className="mb-3 size-20" />
      <h1 className="text-4xl">{title}</h1>
      <p>{text}</p>
      {children}
    </section>
  );
}
