"use client"

import * as React from "react"
import { CartesianGrid, Legend, Tooltip, XAxis, YAxis } from "recharts"
import type { TooltipContentProps } from "recharts"
import type { LegendPayload } from "recharts/types/component/DefaultLegendContent"

import { cn } from "@/lib/utils"

// Series step down from the primary toward the background, so charts follow the theme.
const chartTones = [
  "var(--primary)",
  "color-mix(in oklch, var(--primary) 62%, var(--background))",
  "color-mix(in oklch, var(--primary) 38%, var(--background))",
  "color-mix(in oklch, var(--primary) 22%, var(--background))",
  "color-mix(in oklch, var(--primary) 12%, var(--background))",
]

// Categorical series: the status hues, for series that must be told apart.
const statusTones = [
  "var(--indigo-solid)",
  "var(--cyan-solid)",
  "var(--jade-solid)",
  "var(--orange-solid)",
  "var(--crimson-solid)",
]

const STATUS_HUES = new Set(["indigo", "cyan", "jade", "orange", "crimson"])

export type ChartPalette = "mono" | "status"

export type ChartConfig = Record<
  string,
  {
    label?: string
    /** Any CSS color, or a status hue: "indigo", "cyan", "jade", "orange", "crimson". */
    color?: string
    /** Icon shown in the legend and the tooltip in place of the swatch. */
    icon?: React.ComponentType<{ className?: string }>
  }
>

const ChartContext = React.createContext<ChartConfig>({})

function useChartConfig() {
  return React.useContext(ChartContext)
}

export function chartColor(key: string) {
  return `var(--color-${key})`
}

// Fixed heights for the loading skeleton, so it doesn't jump between renders.
const SKELETON_BARS = [42, 58, 50, 72, 64, 86, 70, 92, 78, 60, 74, 88]

function Chart({
  config,
  palette = "mono",
  loading = false,
  empty,
  className,
  children,
}: {
  config: ChartConfig
  /** "mono" steps the primary toward the background; "status" uses the status hues. */
  palette?: ChartPalette
  /** Shows a pulsing skeleton in place of the chart. */
  loading?: boolean
  /** When set, shows this (or "No data yet") in place of the chart. */
  empty?: boolean | React.ReactNode
  className?: string
  children: React.ReactElement<{
    width?: number
    height?: number
    responsive?: boolean
  }>
}) {
  const frame = React.useRef<HTMLDivElement>(null)
  const [size, setSize] = React.useState({ width: 0, height: 0 })

  React.useEffect(() => {
    const node = frame.current
    if (!node) {
      return
    }

    const measure = () => {
      const rect = node.getBoundingClientRect()
      const width = Math.round(rect.width)
      const height = Math.round(rect.height)
      setSize((current) =>
        current.width === width && current.height === height ? current : { width, height }
      )
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const chart = React.Children.only(children)
  const isEmpty = empty !== undefined && empty !== false && empty !== null

  return (
    <ChartContext.Provider value={config}>
      <div
        ref={frame}
        data-slot="chart"
        data-state={loading ? "loading" : isEmpty ? "empty" : undefined}
        aria-busy={loading || undefined}
        className={cn(
          "relative aspect-video w-full min-w-0 text-xs",
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-surface]:outline-none [&_.recharts-wrapper]:outline-none",
          "[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted/70 [&_.recharts-rectangle.recharts-tooltip-cursor]:stroke-transparent",
          "[&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-curve.recharts-tooltip-cursor]:[stroke-dasharray:3_3]",
          "[&_.recharts-sector]:outline-none [&_.recharts-dot]:outline-none [&_.recharts-layer]:outline-none",
          className
        )}
        style={chartVars(config, palette)}
      >
        {loading ? (
          <div
            data-slot="chart-loading"
            className="absolute inset-0 flex items-end gap-[3%] px-[2%] pb-6"
          >
            {SKELETON_BARS.map((height, index) => (
              <span
                key={index}
                className="flex-1 animate-pulse rounded-t-md bg-muted"
                style={{ height: `${height}%`, animationDelay: `${index * 60}ms` }}
              />
            ))}
            <span className="sr-only">Loading chart</span>
          </div>
        ) : isEmpty ? (
          <div
            data-slot="chart-empty"
            className="absolute inset-0 grid place-items-center rounded-2xl border border-dashed border-border text-xs text-muted-foreground"
          >
            {empty === true ? "No data yet" : empty}
          </div>
        ) : size.width > 0 && size.height > 0 ? (
          React.cloneElement(chart, {
            width: size.width,
            height: size.height,
            responsive: false,
          })
        ) : null}
      </div>
    </ChartContext.Provider>
  )
}

type ChartTooltipOptions = {
  /** Series marker: a dot, a bar, or a dashed bar. */
  indicator?: "dot" | "line" | "dashed"
  hideLabel?: boolean
  hideIndicator?: boolean
  /** Adds a row with the sum of the values. */
  showTotal?: boolean
  totalLabel?: string
  /** Turns the heading (the x value) into text. */
  formatLabel?: (label: unknown, payload: ReadonlyArray<ChartTooltipItem>) => React.ReactNode
  /** Turns a value into text. Defaults to grouped digits. */
  formatValue?: (value: unknown, key: string) => React.ReactNode
}

type ChartTooltipItem = NonNullable<TooltipContentProps["payload"]>[number]

function ChartTooltip({
  indicator,
  hideLabel,
  hideIndicator,
  showTotal,
  totalLabel,
  formatLabel,
  formatValue,
  ...props
}: React.ComponentProps<typeof Tooltip> & ChartTooltipOptions) {
  const options = { indicator, hideLabel, hideIndicator, showTotal, totalLabel, formatLabel, formatValue }
  return (
    <Tooltip
      wrapperStyle={{ outline: "none", zIndex: 30 }}
      animationDuration={150}
      content={(content) => <ChartTooltipContent {...content} {...options} />}
      {...props}
    />
  )
}

function ChartIndicator({
  indicator,
  color,
}: {
  indicator: NonNullable<ChartTooltipOptions["indicator"]>
  color?: string
}) {
  return (
    <span
      aria-hidden
      data-slot="chart-indicator"
      className={cn(
        "shrink-0",
        indicator === "dot" && "size-2 rounded-[3px]",
        indicator === "line" && "h-3 w-1 rounded-full",
        indicator === "dashed" && "h-3 w-0 border-s-2 border-dashed"
      )}
      style={indicator === "dashed" ? { borderColor: color } : { background: color }}
    />
  )
}

function ChartTooltipContent({
  active,
  payload,
  label,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  showTotal = false,
  totalLabel = "Total",
  formatLabel,
  formatValue,
}: Partial<Pick<TooltipContentProps, "active" | "payload" | "label">> & ChartTooltipOptions) {
  const config = useChartConfig()
  if (!active || !payload?.length) {
    return null
  }

  const heading = formatLabel ? formatLabel(label, payload) : label
  const total = payload.reduce(
    (sum, item) => sum + (typeof item.value === "number" ? item.value : 0),
    0
  )
  const format = (value: unknown, key: string) =>
    formatValue ? formatValue(value, key) : formatChartValue(value)

  return (
    <div
      data-slot="chart-tooltip"
      className="grid min-w-36 gap-2 rounded-xl bg-popover px-3 py-2.5 text-xs text-popover-foreground shadow-lg ring-1 ring-border"
    >
      {!hideLabel && heading != null && heading !== "" ? (
        <div className="font-medium text-foreground">{heading}</div>
      ) : null}
      <div className="grid gap-1.5">
        {payload.map((item) => {
          const key = String(item.dataKey ?? item.name ?? "")
          const name = String(item.name ?? "")
          const itemConfig = config[key] ?? config[name]
          const color = item.color ?? item.fill ?? itemConfig?.color
          const Icon = itemConfig?.icon

          return (
            <div key={`${key}-${name}`} className="flex items-center gap-2">
              {Icon ? (
                <Icon className="size-3.5 shrink-0 text-muted-foreground" />
              ) : hideIndicator ? null : (
                <ChartIndicator indicator={indicator} color={color} />
              )}
              <span className="flex-1 text-muted-foreground">{itemConfig?.label ?? name}</span>
              <span className="ms-4 font-medium text-foreground tabular-nums">
                {format(item.value, key)}
              </span>
            </div>
          )
        })}
      </div>
      {showTotal && payload.length > 1 ? (
        <div className="flex items-center justify-between gap-4 border-t border-border pt-2">
          <span className="text-muted-foreground">{totalLabel}</span>
          <span className="font-medium text-foreground tabular-nums">{format(total, "total")}</span>
        </div>
      ) : null}
    </div>
  )
}

function ChartLegend({
  hideIcon,
  ...props
}: React.ComponentProps<typeof Legend> & { hideIcon?: boolean }) {
  return (
    <Legend
      verticalAlign="bottom"
      align="left"
      content={(content) => (
        <ChartLegendContent
          payload={content.payload}
          hideIcon={hideIcon}
          align={props.align ?? "left"}
          verticalAlign={props.verticalAlign ?? "bottom"}
        />
      )}
      {...props}
    />
  )
}

function ChartLegendContent({
  payload,
  hideIcon = false,
  align = "left",
  verticalAlign = "bottom",
}: {
  payload?: ReadonlyArray<LegendPayload>
  hideIcon?: boolean
  align?: "left" | "center" | "right"
  verticalAlign?: "top" | "middle" | "bottom"
}) {
  const config = useChartConfig()
  if (!payload?.length) {
    return null
  }

  return (
    <div
      data-slot="chart-legend"
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-1",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        align === "center" && "justify-center",
        align === "right" && "justify-end"
      )}
    >
      {payload.map((entry) => {
        const key = String(entry.dataKey ?? entry.value ?? "")
        const name = String(entry.value ?? "")
        const itemConfig = config[key] ?? config[name]
        const Icon = itemConfig?.icon

        return (
          <span
            key={`${key}-${name}`}
            className={cn(
              "inline-flex items-center gap-1.5 text-muted-foreground",
              entry.inactive && "opacity-50"
            )}
          >
            {Icon && !hideIcon ? (
              <Icon className="size-3.5 shrink-0" />
            ) : (
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-[3px]"
                style={{ background: entry.color }}
              />
            )}
            {itemConfig?.label ?? name}
          </span>
        )
      })}
    </div>
  )
}

function ChartGrid(props: React.ComponentProps<typeof CartesianGrid>) {
  return (
    <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" {...props} />
  )
}

function ChartXAxis(props: React.ComponentProps<typeof XAxis>) {
  return (
    <XAxis
      tickLine={false}
      axisLine={false}
      tickMargin={8}
      minTickGap={16}
      tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
      {...props}
    />
  )
}

function ChartYAxis(props: React.ComponentProps<typeof YAxis>) {
  return (
    <YAxis
      tickLine={false}
      axisLine={false}
      width="auto"
      tickMargin={4}
      tickFormatter={(value: unknown) => formatCompact(value)}
      tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
      {...props}
    />
  )
}

/**
 * Vertical fade for area fills. Put it in the chart's `<defs>` and fill with
 * `url(#id)`.
 */
function ChartGradient({
  id,
  color,
  from = 0.3,
  to = 0,
}: {
  id: string
  color: string
  /** Opacity at the top. */
  from?: number
  /** Opacity at the bottom. */
  to?: number
}) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={color} stopOpacity={from} />
      <stop offset="100%" stopColor={color} stopOpacity={to} />
    </linearGradient>
  )
}

function resolveColor(color: string) {
  return STATUS_HUES.has(color) ? `var(--${color}-solid)` : color
}

function chartVars(config: ChartConfig, palette: ChartPalette = "mono"): React.CSSProperties {
  const tones = palette === "status" ? statusTones : chartTones
  const style: Record<string, string> = {}
  Object.entries(config).forEach(([key, item], index) => {
    style[`--color-${key}`] = item.color ? resolveColor(item.color) : tones[index % tones.length]
  })
  return style
}

function formatChartValue(value: unknown) {
  if (typeof value === "number") {
    return value.toLocaleString("en-US")
  }
  if (Array.isArray(value)) {
    return value.map((item) => String(item)).join(" – ")
  }
  return value == null ? "" : String(value)
}

/** 1200 → "1.2K", 3400000 → "3.4M". Strings pass through. */
function formatCompact(value: unknown) {
  if (typeof value !== "number") {
    return value == null ? "" : String(value)
  }
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value)
}

export {
  Chart,
  ChartGradient,
  ChartGrid,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  ChartXAxis,
  ChartYAxis,
  formatChartValue,
  formatCompact,
}
