<script setup lang="ts">
import { computed, provide, reactive, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { chartKey, chartVars, type ChartConfig, type ChartPalette } from "./context"

const props = withDefaults(
  defineProps<{
    config: ChartConfig
    /** "mono" steps the primary toward the background; "status" uses the status hues. */
    palette?: ChartPalette
    /** Shows a pulsing skeleton in place of the chart. */
    loading?: boolean
    /** Shows this message (true: "No data yet") in place of the chart. */
    empty?: boolean | string
    class?: HTMLAttributes["class"]
  }>(),
  { palette: "mono", loading: false, empty: undefined },
)

// Fixed heights for the loading skeleton, so it doesn't jump between renders.
const skeletonBars = [42, 58, 50, 72, 64, 86, 70, 92, 78, 60, 74, 88]
const isEmpty = computed(() => props.empty !== undefined && props.empty !== false && props.empty !== "")

provide(chartKey, {
  config: computed(() => props.config),
  grid: reactive({ horizontal: false, vertical: false }),
})

// The Unovis container fills what is left of the frame once a ChartLegend takes its row.
const frameClassName =
  "flex aspect-video w-full min-w-0 flex-col text-xs [&_.unovis-xy-container]:min-h-0 [&_.unovis-xy-container]:w-full [&_.unovis-xy-container]:flex-1 [&_.unovis-single-container]:min-h-0 [&_.unovis-single-container]:w-full [&_.unovis-single-container]:flex-1"

// Unovis reads its colours from CSS variables: point them at the theme.
const visVars: Record<string, string> = {
  "--vis-font-family": "inherit",
  "--vis-axis-font-family": "inherit",
  "--vis-axis-tick-label-color": "var(--muted-foreground)",
  "--vis-dark-axis-tick-label-color": "var(--muted-foreground)",
  "--vis-axis-tick-label-font-size": "12px",
  "--vis-axis-grid-color": "var(--border)",
  "--vis-dark-axis-grid-color": "var(--border)",
  "--vis-axis-domain-color": "var(--border)",
  "--vis-dark-axis-domain-color": "var(--border)",
  "--vis-crosshair-line-stroke-color": "var(--border)",
  "--vis-crosshair-circle-stroke-color": "var(--background)",
  "--vis-tooltip-background-color": "transparent",
  "--vis-dark-tooltip-background-color": "transparent",
  "--vis-tooltip-border-color": "transparent",
  "--vis-dark-tooltip-border-color": "transparent",
  "--vis-tooltip-shadow-color": "transparent",
  "--vis-dark-tooltip-shadow-color": "transparent",
  "--vis-tooltip-box-shadow": "none",
  "--vis-tooltip-backdrop-filter": "none",
  "--vis-tooltip-padding": "0",
  "--vis-tooltip-text-color": "var(--popover-foreground)",
  "--vis-dark-tooltip-text-color": "var(--popover-foreground)",
}

const style = computed(() => ({ ...visVars, ...chartVars(props.config, props.palette) }))
</script>

<template>
  <div
    data-slot="chart"
    :data-state="loading ? 'loading' : isEmpty ? 'empty' : undefined"
    :aria-busy="loading || undefined"
    :class="cn('relative', frameClassName, props.class)"
    :style="style"
  >
    <div v-if="loading" data-slot="chart-loading" class="absolute inset-0 flex items-end gap-[3%] px-[2%] pb-6">
      <span
        v-for="(height, index) in skeletonBars"
        :key="index"
        class="flex-1 animate-pulse rounded-t-md bg-muted"
        :style="{ height: `${height}%`, animationDelay: `${index * 60}ms` }"
      />
      <span class="sr-only">Loading chart</span>
    </div>
    <div
      v-else-if="isEmpty"
      data-slot="chart-empty"
      class="absolute inset-0 grid place-items-center rounded-2xl border border-dashed border-border text-xs text-muted-foreground"
    >
      {{ empty === true ? "No data yet" : empty }}
    </div>
    <slot v-else />
  </div>
</template>
