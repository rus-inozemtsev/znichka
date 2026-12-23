/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API/File_drag_and_drop
 * @see https://react.dev/reference/react/useEffectEvent
 */
"use client";

import { useEffect, useEffectEvent, useState } from "react";

/** Time without drag events after which the drag is over, in milliseconds. */
const DRAG_TIMEOUT = 500;

/**
 * Receives files that are dropped anywhere on the page.
 *
 * - ignores drags without files
 * - prevents the browser from opening the dropped files
 * - returns true while files are over the page
 */
export function useFileDrop(onDrop: (data: DataTransfer) => void): boolean {
  const [isDragging, setIsDragging] = useState(false);
  const receive = useEffectEvent(onDrop);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      clearTimeout(timer);
      setIsDragging(false);
    };
    const handle = (event: DragEvent) => {
      const data = event.dataTransfer;
      if (!data?.types.includes("Files")) {
        return;
      }
      event.preventDefault();
      if (event.type === "drop") {
        finish();
        receive(data);
        return;
      }
      setIsDragging(true);
      clearTimeout(timer);
      timer = setTimeout(finish, DRAG_TIMEOUT);
    };
    window.addEventListener("dragover", handle);
    window.addEventListener("drop", handle);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("dragover", handle);
      window.removeEventListener("drop", handle);
    };
  }, []);

  return isDragging;
}
