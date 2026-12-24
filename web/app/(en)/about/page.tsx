import { AboutPage } from "@/components/AboutPage";
import { homeMetadata } from "@/lib/metadata";

export { landingViewport as viewport } from "@/lib/viewport";

export const generateMetadata = () => homeMetadata("en");

export default function Page() {
  return <AboutPage locale="en" />;
}
