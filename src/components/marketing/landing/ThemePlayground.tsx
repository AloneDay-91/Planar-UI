"use client";

import * as React from "react";
import { useTheme } from "next-themes";

import { InView } from "@/components/marketing/landing/InView";
import { delay } from "@/components/marketing/landing/motion";
import { PaintBackdrop } from "@/components/marketing/PaintBackdrop";
import { PLANAR_SITE_PRESET } from "@/components/snap-cn/site-preset";
import { ThemeControls } from "@/components/theme/ThemeControls";
import { ThemePreview } from "@/components/theme/ThemePreview";
import { StaticThemeDraft } from "@/components/theme/theme-draft";

const subscribeNoop = () => () => {};

/**
 * A picture of the real Customize page: the controls and the preview are the
 * page's own components on a fixed preset, laid out wide and cut by the frame.
 */
export function ThemePlayground() {
  const { resolvedTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const palette = mounted && resolvedTheme === "dark" ? "dark" : "light";

  const mask =
    "linear-gradient(to right, #000 62%, transparent), linear-gradient(to bottom, #000 58%, transparent)";

  return (
    <InView threshold={0.15}>
      <div
        className="lp-rise h-[34rem] overflow-hidden md:h-[40rem]"
        style={{
          ...delay(0),
          WebkitMaskImage: mask,
          maskImage: mask,
          WebkitMaskComposite: "source-in",
          maskComposite: "intersect",
        }}
      >
        {/* The hero's painting behind the page; the border and the painting fade with it. */}
        <div
          aria-hidden
          inert
          className="relative h-[60rem] w-[88rem] overflow-hidden rounded-[min(var(--radius-4xl),24px)] border border-border p-6 sm:p-10"
        >
          <PaintBackdrop />
          <div className="relative flex w-[80rem] overflow-hidden rounded-[min(var(--radius-4xl),24px)] border border-border bg-background">
            <StaticThemeDraft preset={PLANAR_SITE_PRESET} palette={palette}>
              <aside className="w-72 shrink-0 border-r border-border px-4 py-5">
                <ThemeControls />
              </aside>
              <div className="min-w-0 flex-1">
                <div className="flex h-11 items-center border-b border-border px-6 text-xs text-muted-foreground">
                  Customize
                </div>
                <ThemePreview />
              </div>
            </StaticThemeDraft>
          </div>
        </div>
      </div>
    </InView>
  );
}
