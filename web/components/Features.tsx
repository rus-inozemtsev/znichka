import { Illustration } from "@/components/Illustration";
import type { Messages } from "@/lib/messages";

/** List of advantages with a small picture on the left. */
export function Features({ features }: { features: Messages["features"] }) {
  return (
    <ul className="flex flex-col gap-10">
      {features.map(({ illustration, title, text }) => (
        <li
          key={illustration}
          className="grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] gap-x-5"
        >
          <Illustration
            name={illustration}
            className="row-span-2 mt-1 size-16 sm:size-18"
          />
          <h2 className="text-xl">{title}</h2>
          <p className="mt-1">{text}</p>
        </li>
      ))}
    </ul>
  );
}
