import { InView } from "@/components/marketing/landing/InView";
import { delay } from "@/components/marketing/landing/motion";
import { Bleed } from "@/components/marketing/landing/Bleed";
import { AnalyticsDashboard } from "@/components/pro/AnalyticsDashboard";
import { ShaderCanvas } from "@/components/shaders/ShaderCanvas";
import { LANDING_SHADER } from "@/components/marketing/landing/landing-shader";

/**
 * The real Analytics Dashboard block, larger than its frame. The frame cuts it
 * flat on the right and at the bottom, with no fade, so it reads as a screen
 * and not a widget. The shader sits behind it; the dashboard stays opaque.
 */
export function BlocksStage() {
  return (
    <figure className="relative overflow-hidden rounded-[min(var(--radius-4xl),24px)] border border-border bg-muted/40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-80 dark:opacity-50"
      >
        <ShaderCanvas config={LANDING_SHADER} maxFps={24} maxDpr={1.25} />
      </div>
      <InView threshold={0.15}>
        <Bleed
          fade="none"
          className="h-[26rem] sm:h-[34rem] lg:h-[40rem]"
          innerClassName="top-6 left-6 w-[78rem] sm:top-10 sm:left-10 lg:top-12 lg:left-12"
        >
          <div className="lp-slide" style={delay(0.1)}>
            <AnalyticsDashboard className="bg-background" />
          </div>
        </Bleed>
      </InView>
      <figcaption className="sr-only">
        The Analytics Dashboard block: an inset sidebar, metric cards with tick
        meters, a revenue chart and a retention grid.
      </figcaption>
    </figure>
  );
}
