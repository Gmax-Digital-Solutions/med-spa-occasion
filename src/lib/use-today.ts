"use client";

import { useSyncExternalStore } from "react";
import { todayIn } from "./dates";

/**
 * Today's date, worked out in the browser, so a page built last week still gets it right.
 * It is null on the server and for the first moment on the page.
 */
export const useToday = () =>
  useSyncExternalStore(
    () => () => {},
    () => todayIn(),
    () => null,
  );
