import { Landing } from "@/components/Landing";
import { homeMetadata } from "@/lib/metadata";

export { landingViewport as viewport } from "@/lib/viewport";

export const metadata = homeMetadata("be");

export default function Page() {
  return <Landing locale="be" />;
}
