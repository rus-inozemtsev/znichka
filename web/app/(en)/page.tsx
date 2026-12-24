import { HomePage } from "@/components/HomePage";
import { homeMetadata } from "@/lib/metadata";

export { homeViewport as generateViewport } from "@/lib/viewport";

export const generateMetadata = () => homeMetadata("en");

export default function Page() {
  return <HomePage locale="en" />;
}
