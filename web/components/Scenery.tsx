/**
 * @see https://nextjs.org/docs/app/getting-started/images#local-images
 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-repeat
 */
import { NightSky } from "@/components/NightSky";
import glow from "@/images/glow.svg";
import land from "@/images/land.svg";

/** Styles of a picture that repeats along the horizon. */
const STRIP =
  "absolute inset-x-0 bg-size-[calc(240*var(--cell))_auto] bg-position-[center_top] bg-repeat-x";

/** Picture of the first screen: the night sky, the glow, the falling star and the land that covers a part of the star. */
export function Scenery({ label }: { label: string }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div
        className={`bottom-[calc(32*var(--cell))] h-[calc(22*var(--cell))] ${STRIP}`}
        style={{ backgroundImage: `url(${glow.src})` }}
      />
      <NightSky label={label} />
      <div
        className={`bottom-0 h-[calc(47*var(--cell))] ${STRIP}`}
        style={{ backgroundImage: `url(${land.src})` }}
      />
    </div>
  );
}
