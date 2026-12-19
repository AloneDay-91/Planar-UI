import { delay } from "@/components/marketing/landing/motion";
import { PaintBackdrop } from "@/components/marketing/PaintBackdrop";
import { AnalyticsDashboard } from "@/components/marketing/landing/HeroDashboard";

/**
 * The hero picture: a whole dashboard, the real Analytics Dashboard block, on
 * the landing painting. The border, the painting and the screen all fade out
 * together at the bottom.
 */
export function HeroStage() {
  return (
    <div
      aria-hidden
      inert
      className="relative mt-12 h-[28rem] overflow-hidden md:mt-16 md:h-[40rem]"
      style={{
        WebkitMaskImage: "linear-gradient(180deg, #000 38%, transparent 94%)",
        maskImage: "linear-gradient(180deg, #000 38%, transparent 94%)",
      }}
    >
      <div className="relative h-[60rem] overflow-hidden rounded-t-[min(var(--radius-4xl),24px)] border border-b-0 border-border px-4 pt-6 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12">
        <PaintBackdrop />
        <div className="lp-rise relative w-[68rem] lg:w-full" style={delay(0.1)}>
          <AnalyticsDashboard className="rounded-b-none border-b-0 bg-background" />
        </div>
      </div>
    </div>
  );
}
