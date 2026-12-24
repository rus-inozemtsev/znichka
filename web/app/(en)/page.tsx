import { Landing } from "@/components/Landing";
import { homeMetadata } from "@/lib/metadata";

export { landingViewport as viewport } from "@/lib/viewport";

export const metadata = homeMetadata("en");

export default function Page() {
  return <Landing locale="en" />;
}
