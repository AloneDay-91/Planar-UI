<script setup lang="ts">
import { computed } from "vue"

import { cn } from "@/lib/utils"
import {
  formatChartValue,
  useChart,
  type ChartConfig,
  type ChartTooltipOptions,
  type ChartTooltipPayload,
} from "./context"

const props = withDefaults(
  defineProps<
    {
      active?: boolean
      payload?: ChartTooltipPayload[]
      label?: string | number | null
      /** Needed only when rendered outside a Chart (ChartTooltip passes it). */
      config?: ChartConfig
    } & ChartTooltipOptions
  >(),
  { indicator: "dot", hideLabel: false, hideIndicator: false, showTotal: false, totalLabel: "Total" },
)

const chart = useChart()
const config = computed(() => props.config ?? chart.config.value)
const format = (value: unknown, key: string) =>
  props.formatValue ? props.formatValue(value, key) : formatChartValue(value)

const rows = computed(() =>
  (props.payload ?? []).map((item) => {
    const key = String(item.dataKey ?? item.name ?? "")
    const name = String(item.name ?? "")
    const itemConfig = config.value[key] ?? config.value[name]
    return {
      id: `${key}-${name}`,
      color: item.color ?? itemConfig?.color,
      icon: itemConfig?.icon,
      label: itemConfig?.label ?? name,
      value: format(item.value, key),
    }
  }),
)

const total = computed(() =>
  format(
    (props.payload ?? []).reduce((sum, item) => sum + (typeof item.value === "number" ? item.value : 0), 0),
    "total",
  ),
)
</script>

<template>
  <div
    v-if="active && payload?.length"
    data-slot="chart-tooltip"
    class="grid min-w-36 gap-2 rounded-xl bg-popover px-3 py-2.5 text-xs text-popover-foreground shadow-lg ring-1 ring-border"
  >
    <div v-if="!hideLabel && label != null && label !== ''" class="font-medium text-foreground">{{ label }}</div>
    <div class="grid gap-1.5">
      <div v-for="row in rows" :key="row.id" class="flex items-center gap-2">
        <component :is="row.icon" v-if="row.icon" class="size-3.5 shrink-0 text-muted-foreground" />
        <span
          v-else-if="!hideIndicator"
          aria-hidden="true"
          data-slot="chart-indicator"
          :class="
            cn(
              'shrink-0',
              indicator === 'dot' && 'size-2 rounded-[3px]',
              indicator === 'line' && 'h-3 w-1 rounded-full',
              indicator === 'dashed' && 'h-3 w-0 border-s-2 border-dashed',
            )
          "
          :style="indicator === 'dashed' ? { borderColor: row.color } : { background: row.color }"
        />
        <span class="flex-1 text-muted-foreground">{{ row.label }}</span>
        <span class="ms-4 font-medium text-foreground tabular-nums">{{ row.value }}</span>
      </div>
    </div>
    <div v-if="showTotal && rows.length > 1" class="flex items-center justify-between gap-4 border-t border-border pt-2">
      <span class="text-muted-foreground">{{ totalLabel }}</span>
      <span class="font-medium text-foreground tabular-nums">{{ total }}</span>
    </div>
  </div>
</template>
