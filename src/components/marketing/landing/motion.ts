import type { CSSProperties } from "react";

/** Inline style for a staggered lp-* animation delay. */
export function delay(seconds: number) {
  return { "--lp-delay": `${seconds}s` } as CSSProperties;
}

/** The closed grid used by feature rows: one outer border, hairline cells. */
export const closedGridClassName =
  "grid gap-px overflow-hidden rounded-[min(var(--radius-4xl),24px)] border border-border bg-border";
