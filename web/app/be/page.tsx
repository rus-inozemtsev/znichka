import { HomePage } from "@/components/HomePage";
import { homeMetadata } from "@/lib/metadata";

export { homeViewport as generateViewport } from "@/lib/viewport";

export const generateMetadata = () => homeMetadata("be");

export default function Page() {
  return <HomePage locale="be" />;
}
