import { InView } from "@/components/marketing/landing/InView";
import { delay } from "@/components/marketing/landing/motion";
import { Bleed } from "@/components/marketing/landing/Bleed";
import { AiDashboardShot } from "@/components/marketing/landing/AiDashboardShot";
import { ShaderCanvas } from "@/components/shaders/ShaderCanvas";
import { LANDING_SHADER } from "@/components/marketing/landing/landing-shader";

/**
 * An AI workspace laid out as a dashboard, larger than its frame. The frame cuts it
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
          className="h-[30rem] sm:h-[40rem] lg:h-[48rem]"
          innerClassName="top-6 left-6 w-[64rem] sm:top-10 sm:left-10 lg:top-12 lg:left-12"
        >
          <div className="lp-slide" style={delay(0.1)}>
            <AiDashboardShot />
          </div>
        </Bleed>
      </InView>
      <figcaption className="sr-only">
        An AI workspace: the conversation history on the left, the active chat
        in the centre, a prompt box at the bottom.
      </figcaption>
    </figure>
  );
}
