/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/waiting
 */
"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/locales";
import {
  activate,
  saveOfflineLanguage,
  watchServiceWorker,
} from "@/lib/service-worker";

/** Properties of the message about a new version. */
interface UpdateNoticeProps {
  locale: Locale;
  text: string;
  action: string;
}

/** Runs the service worker and shows a button when its new version is ready. */
export function UpdateNotice({ locale, text, action }: UpdateNoticeProps) {
  const [worker, setWorker] = useState<ServiceWorker | null>(null);

  useEffect(() => watchServiceWorker(setWorker), []);
  useEffect(() => {
    saveOfflineLanguage(locale).catch(() => {});
  }, [locale]);

  return (
    worker && (
      <div
        role="status"
        className="ui-notice fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2"
      >
        {text}
        <button
          type="button"
          onClick={() => activate(worker)}
          className="ui-button ui-button-quiet"
        >
          {action}
        </button>
      </div>
    )
  );
}
