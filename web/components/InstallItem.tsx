/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeinstallprompt_event
 * @see https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal
 */
"use client";

import { useEffect, useState } from "react";
import {
  findSafari,
  type InstallEvent,
  installDialogId,
  type Safari,
} from "@/lib/install";
import { MENU_ITEM } from "@/lib/styles";

/**
 * Menu item that installs the application.
 *
 * - opens the window of the browser, or the steps for Safari
 * - is hidden where the application is installed or cannot be installed
 */
export function InstallItem({ label }: { label: string }) {
  const [way, setWay] = useState<InstallEvent | Safari | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const frame = requestAnimationFrame(() =>
      setWay((current) => current ?? findSafari()),
    );
    const offer = (event: Event) => {
      event.preventDefault();
      setWay(event as InstallEvent);
    };
    window.addEventListener("beforeinstallprompt", offer, { signal });
    window.addEventListener("appinstalled", () => setWay(null), { signal });
    return () => {
      cancelAnimationFrame(frame);
      controller.abort();
    };
  }, []);

  if (!way) {
    return null;
  }

  const install = () => {
    if (typeof way === "string") {
      document
        .querySelector<HTMLDialogElement>(`dialog#${installDialogId(way)}`)
        ?.showModal();
    } else {
      setWay(null);
      void way.prompt();
    }
  };

  return (
    <button type="button" onClick={install} className={MENU_ITEM}>
      {label}
    </button>
  );
}
