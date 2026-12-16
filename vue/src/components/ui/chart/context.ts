import { computed, inject, reactive, type Component, type ComputedRef, type InjectionKey } from "vue"

// Series step down from the primary toward the background, so charts follow the theme.
export const chartTones = [
  "var(--primary)",
  "color-mix(in oklch, var(--primary) 62%, var(--background))",
  "color-mix(in oklch, var(--primary) 38%, var(--background))",
  "color-mix(in oklch, var(--primary) 22%, var(--background))",
  "color-mix(in oklch, var(--primary) 12%, var(--background))",
]

// Categorical series: the status hues, for series that must be told apart.
export const statusTones = [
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
    icon?: Component
  }
>

export type ChartTooltipOptions = {
  /** Series marker: a dot, a bar, or a dashed bar. */
  indicator?: "dot" | "line" | "dashed"
  hideLabel?: boolean
  hideIndicator?: boolean
  /** Adds a row with the sum of the values. */
  showTotal?: boolean
  totalLabel?: string
  /** Turns a value into text. Defaults to grouped digits. */
  formatValue?: (value: unknown, key: string) => string
}

export type ChartTooltipPayload = {
  dataKey?: string
  name?: string
  value?: unknown
  color?: string
}

export type ChartLegendPayload = {
  dataKey?: string
  value?: string
  color?: string
}

export function chartColor(key: string) {
  return `var(--color-${key})`
}

function resolveColor(color: string) {
  return STATUS_HUES.has(color) ? `var(--${color}-solid)` : color
}

export function chartVars(config: ChartConfig, palette: ChartPalette = "mono"): Record<string, string> {
  const tones = palette === "status" ? statusTones : chartTones
  const style: Record<string, string> = {}
  Object.entries(config).forEach(([key, item], index) => {
    style[`--color-${key}`] = item.color ? resolveColor(item.color) : tones[index % tones.length]
  })
  return style
}

/** 1200 → "1.2K", 3400000 → "3.4M". Strings pass through. */
export function formatCompact(value: unknown) {
  if (typeof value !== "number") {
    return value == null ? "" : String(value)
  }
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value)
}

export function formatChartValue(value: unknown) {
  if (typeof value === "number") {
    return value.toLocaleString("en-US")
  }
  if (Array.isArray(value)) {
    return value.map((item) => String(item)).join(" – ")
  }
  return value == null ? "" : String(value)
}

export interface ChartContext {
  config: ComputedRef<ChartConfig>
  /** Set by ChartGrid, drawn by the axes: horizontal lines on the y axis, vertical on the x axis. */
  grid: { horizontal: boolean; vertical: boolean }
}

export const chartKey: InjectionKey<ChartContext> = Symbol("Chart")

export function useChart(): ChartContext {
  return inject(chartKey, {
    config: computed(() => ({})),
    grid: reactive({ horizontal: false, vertical: false }),
  })
}
