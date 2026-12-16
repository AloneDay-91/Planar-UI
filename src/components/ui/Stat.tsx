import * as React from "react"
import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from "lucide-react"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/Tooltip"
import { cn } from "@/lib/utils"

function Stat({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat"
      className={cn("flex min-w-0 flex-col gap-1", className)}
      {...props}
    />
  )
}

function StatLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-label"
      className={cn("text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function StatValue({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-value"
      className={cn(
        "font-heading text-2xl leading-none font-medium tracking-tight tabular-nums",
        className
      )}
      {...props}
    />
  )
}

type StatTrend = "up" | "down" | "neutral"

const trendIcon = {
  up: ArrowUpRightIcon,
  down: ArrowDownRightIcon,
  neutral: MinusIcon,
} satisfies Record<StatTrend, React.ComponentType<{ className?: string }>>

const trendLabel: Record<StatTrend, string> = {
  up: "Up",
  down: "Down",
  neutral: "No change",
}

function StatDelta({
  className,
  trend = "neutral",
  intent,
  variant = "badge",
  srLabel = trendLabel[trend],
  children,
  ...props
}: React.ComponentProps<"span"> & {
  trend?: StatTrend
  /** Which colour reads as good. Defaults to the trend: up is jade, down is crimson. */
  intent?: "positive" | "negative" | "neutral"
  /** badge: tinted pill. text: ink only, to sit in a sentence ("+18.4% vs. prior period"). */
  variant?: "badge" | "text"
  srLabel?: string
}) {
  const Icon = trendIcon[trend]
  const tone =
    intent ?? (trend === "up" ? "positive" : trend === "down" ? "negative" : "neutral")

  return (
    <span
      data-slot="stat-delta"
      data-trend={trend}
      data-variant={variant}
      className={cn(
        "inline-flex w-fit items-center gap-0.5 text-xs font-medium tabular-nums",
        variant === "badge" && "rounded-2xl px-1.5 py-0.5",
        variant === "badge" && tone === "positive" && "bg-jade-wash text-jade-ink",
        variant === "badge" && tone === "negative" && "bg-crimson-wash text-crimson-ink",
        variant === "badge" && tone === "neutral" && "bg-secondary text-secondary-foreground",
        variant === "text" && "gap-1",
        variant === "text" && tone === "positive" && "text-jade-ink",
        variant === "text" && tone === "negative" && "text-crimson-ink",
        variant === "text" && tone === "neutral" && "text-muted-foreground",
        className
      )}
      {...props}
    >
      <Icon aria-hidden className="size-3" />
      <span className="sr-only">{srLabel} </span>
      {children}
    </span>
  )
}

function StatDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="stat-description"
      className={cn("m-0 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

type StatBarColor = "primary" | "indigo" | "cyan" | "jade" | "orange" | "crimson"

const barColor: Record<StatBarColor, string> = {
  primary: "bg-primary",
  indigo: "bg-indigo-solid",
  cyan: "bg-cyan-solid",
  jade: "bg-jade-solid",
  orange: "bg-orange-solid",
  crimson: "bg-crimson-solid",
}

function StatBar({
  className,
  value,
  max = 100,
  segments = 48,
  color = "primary",
  label,
  tooltip = false,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "color"> & {
  /** Current value, between 0 and max. */
  value: number
  max?: number
  /** How many ticks the bar is cut into. */
  segments?: number
  color?: StatBarColor
  /** Accessible name of the meter. */
  label?: string
  /** Tooltip on hover and focus. `true` shows the percentage; pass a node for your own text. */
  tooltip?: boolean | React.ReactNode
}) {
  const safeMax = max > 0 ? max : 100
  const clamped = Math.min(Math.max(value, 0), safeMax)
  const filled = Math.round((clamped / safeMax) * segments)

  const percent = Math.round((clamped / safeMax) * 100)

  const bar = (
    <div
      data-slot="stat-bar"
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      className={cn(
        "flex h-3 w-full items-stretch justify-between gap-px",
        // A taller hit area than the 12px ticks, so the tooltip is easy to reach.
        tooltip !== false &&
          "-my-1 box-content cursor-default rounded-sm py-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
        className
      )}
      {...props}
    >
      {Array.from({ length: segments }, (_, i) => (
        <span
          key={i}
          aria-hidden
          data-filled={i < filled ? "" : undefined}
          className={cn(
            "w-0.5 shrink-0 rounded-full",
            i < filled ? barColor[color] : "bg-border"
          )}
        />
      ))}
    </div>
  )

  if (tooltip === false || tooltip == null) return bar

  return (
    <Tooltip>
      {/* Focusable, so the tooltip also opens from the keyboard. */}
      <TooltipTrigger render={bar} tabIndex={0} delay={0} />
      <TooltipContent side="top" className="tabular-nums">
        {tooltip === true ? `${percent}%` : tooltip}
      </TooltipContent>
    </Tooltip>
  )
}

export { Stat, StatLabel, StatValue, StatDelta, StatDescription, StatBar }
export type { StatBarColor }
