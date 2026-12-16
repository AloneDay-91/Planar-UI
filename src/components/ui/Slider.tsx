"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

type SliderVariant = "default" | "block"

const styles: Record<
  SliderVariant,
  { track: string; indicator: string; thumb: string }
> = {
  default: {
    track: "relative h-1 w-full rounded-full bg-muted select-none",
    indicator: "rounded-full bg-primary select-none",
    thumb:
      "group/thumb size-4 cursor-pointer rounded-full bg-background ring-1 dark:bg-foreground ring-foreground/10 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/30 [&_input]:cursor-pointer",
  },
  // A tall well; the selection is a paper block with grip lines just inside its edges.
  block: {
    track: "relative h-9 w-full rounded-xl bg-muted ring-1 ring-border ring-inset select-none dark:bg-input/30",
    indicator:
      "top-0.5 h-[calc(100%-4px)]! rounded-[10px] bg-background ring-1 ring-border select-none dark:bg-input dark:ring-foreground/10",
    thumb:
      "group/thumb h-full w-4 cursor-ew-resize rounded-md outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/30 [&_input]:cursor-ew-resize",
  },
}

function Slider({
  className,
  children,
  variant = "default",
  tooltip = variant === "block" ? "always" : false,
  formatTooltip = (value) => value.toLocaleString(),
  showLimits = variant === "block",
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: SliderPrimitive.Root.Props & {
  /** default: thin track and round thumb. block: tall well, the selection is a paper block with grips. */
  variant?: SliderVariant
  /**
   * Show the value in a bubble on each thumb. `true` shows it on hover,
   * focus, and drag; `"always"` keeps it visible. Defaults to "always" for block.
   */
  tooltip?: boolean | "always"
  /** Text of the bubble. Defaults to the number in the user's locale. */
  formatTooltip?: (value: number) => React.ReactNode
  /** Print min and max under the ends of the track. Defaults to true for block. */
  showLimits?: boolean
}) {
  // The bubble needs the live value, controlled or not.
  const [uncontrolled, setUncontrolled] = React.useState<number | readonly number[]>(
    defaultValue ?? min
  )
  const current = value ?? uncontrolled
  const values = typeof current === "number" ? [current] : current
  const style = styles[variant]
  const near = (a: number, b: number) => Math.abs(a - b) / Math.max(max - min, 1) < 0.1
  const block = variant === "block"

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      data-variant={variant}
      className={cn("flex w-full flex-col", variant === "block" ? "gap-1.5" : "gap-2", className)}
      value={value}
      defaultValue={defaultValue}
      min={min}
      max={max}
      onValueChange={(next, details) => {
        if (value === undefined) setUncontrolled(next)
        onValueChange?.(next, details)
      }}
      {...props}
    >
      {children ?? (
        <>
          <SliderPrimitive.Control className="flex w-full items-center">
            <SliderPrimitive.Track className={style.track}>
              <SliderPrimitive.Indicator className={style.indicator} />
              {values.map((thumbValue, index) => {
                // Block grips sit inside the selection: the first one of a range
                // leans right, every other one leans left.
                const lean = block ? (values.length > 1 && index === 0 ? "start" : "end") : null
                return (
                  <SliderPrimitive.Thumb
                    key={index}
                    index={values.length > 1 ? index : undefined}
                    aria-label={ariaLabel}
                    aria-labelledby={ariaLabelledBy}
                    className={style.thumb}
                  >
                    <span
                      className={cn(
                        "pointer-events-none absolute inset-0 flex items-center justify-center",
                        lean === "start" && "translate-x-1.5",
                        lean === "end" && "-translate-x-1.5"
                      )}
                    >
                      {block ? (
                        <span
                          aria-hidden
                          className="h-3.5 w-0.5 rounded-full bg-muted-foreground/60 transition-colors group-hover/thumb:bg-foreground group-data-dragging/thumb:bg-foreground"
                        />
                      ) : null}
                      {tooltip ? (
                        <span
                          aria-hidden
                          data-slot="slider-tooltip"
                          className={cn(
                            "absolute left-1/2 -translate-x-1/2 font-medium whitespace-nowrap tabular-nums transition-[opacity,scale] duration-100",
                            block
                              ? // Badge shape (h-5 pill), one step under text-xs.
                                "top-full mt-1.5 flex h-5 items-center rounded-2xl bg-primary px-1.5 text-[11px] text-primary-foreground"
                              : "bottom-full mb-2 rounded-xl bg-popover px-2 py-1 text-xs text-popover-foreground shadow-lg ring-1 ring-foreground/5 dark:ring-foreground/10",
                            // Beside the thumb on a vertical slider.
                            "group-data-[orientation=vertical]/thumb:top-1/2 group-data-[orientation=vertical]/thumb:bottom-auto group-data-[orientation=vertical]/thumb:left-full group-data-[orientation=vertical]/thumb:my-0 group-data-[orientation=vertical]/thumb:ms-2 group-data-[orientation=vertical]/thumb:translate-x-0 group-data-[orientation=vertical]/thumb:-translate-y-1/2",
                            tooltip !== "always" &&
                              "scale-95 opacity-0 group-hover/thumb:scale-100 group-hover/thumb:opacity-100 group-has-[:focus-visible]/thumb:scale-100 group-has-[:focus-visible]/thumb:opacity-100 group-data-dragging/thumb:scale-100 group-data-dragging/thumb:opacity-100"
                          )}
                        >
                          {formatTooltip(thumbValue)}
                        </span>
                      ) : null}
                    </span>
                  </SliderPrimitive.Thumb>
                )
              })}
            </SliderPrimitive.Track>
          </SliderPrimitive.Control>
          {showLimits ? (
            <div
              aria-hidden
              data-slot="slider-limits"
              className="flex h-5 items-center justify-between text-[11px] text-muted-foreground tabular-nums"
            >
              {/* A limit steps aside while a value pill sits on top of it. */}
              <span className={cn("transition-opacity", tooltip && near(values[0], min) && "opacity-0")}>
                {formatTooltip(min)}
              </span>
              <span className={cn("transition-opacity", tooltip && near(values[values.length - 1], max) && "opacity-0")}>
                {formatTooltip(max)}
              </span>
            </div>
          ) : null}
        </>
      )}
    </SliderPrimitive.Root>
  )
}

export { Slider }
export type { SliderVariant }
