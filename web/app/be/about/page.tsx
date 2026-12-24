import { AboutPage } from "@/components/AboutPage";
import { homeMetadata } from "@/lib/metadata";

export { landingViewport as viewport } from "@/lib/viewport";

export const generateMetadata = () => homeMetadata("be");

export default function Page() {
  return <AboutPage locale="be" />;
}
