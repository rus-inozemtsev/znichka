/**
 * @see https://nextjs.org/docs/app/api-reference/components/image#src
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata#opengraph
 */
import social from "@/images/social.png";

/** Picture for link previews. */
export const socialImage = {
  url: social.src,
  width: social.width,
  height: social.height,
  alt: "Znichka by Plotno",
};
