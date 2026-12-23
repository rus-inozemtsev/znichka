import { Star } from "@/components/Star";

/** Mark and name of the product. */
export function Brand() {
  return (
    <span className="inline-flex items-center gap-2.5 font-heading text-xl font-semibold tracking-tight">
      <Star className="size-8" />
      znichka
    </span>
  );
}
