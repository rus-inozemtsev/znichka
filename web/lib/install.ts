/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/BeforeInstallPromptEvent
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vendor
 */

/** Event with which a browser offers to install the application. */
export interface InstallEvent extends Event {
  prompt: () => Promise<unknown>;
}

/** Kinds of Safari, where the user installs the application by hand. */
export type Safari = "phone" | "mac";

/** Returns the identifier of the window with the steps for one kind of Safari. */
export function installDialogId(safari: Safari): string {
  return `install-${safari}`;
}

/** Returns the kind of the Apple browser, or null if the browser is a different one or the application is installed. */
export function findSafari(): Safari | null {
  const isInstalled = window.matchMedia("(display-mode: standalone)").matches;
  if (isInstalled || !navigator.vendor.startsWith("Apple")) {
    return null;
  }
  return navigator.maxTouchPoints > 1 ? "phone" : "mac";
}
