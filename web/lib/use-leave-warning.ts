/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event
 */
import { useEffect } from "react";

/** Makes the browser ask before the page is closed while the condition is true. */
export function useLeaveWarning(hasUnsaved: boolean): void {
  useEffect(() => {
    if (!hasUnsaved) {
      return;
    }
    const ask = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [hasUnsaved]);
}
