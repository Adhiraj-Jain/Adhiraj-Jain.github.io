"use client";

import { useSyncExternalStore } from "react";
import { durationLabel } from "@/lib/format";

const noop = () => () => {};

/** Length of an ongoing role. Rendered at build time, then refreshed in the browser so it never goes stale. */
export function Duration({ period, initial }: { period: string; initial: string }) {
  const value = useSyncExternalStore(noop, () => durationLabel(period), () => initial);
  return <>{value}</>;
}
