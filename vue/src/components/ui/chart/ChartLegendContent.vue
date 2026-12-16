<script setup lang="ts">
import { computed } from "vue"

import { cn } from "@/lib/utils"
import { useChart, type ChartLegendPayload } from "./context"

const props = withDefaults(
  defineProps<{
    payload?: ChartLegendPayload[]
    /** Show swatches even when the config has icons. */
    hideIcon?: boolean
    align?: "left" | "center" | "right"
  }>(),
  { hideIcon: false, align: "left" },
)
const { config } = useChart()

const entries = computed(() =>
  (props.payload ?? []).map((entry) => {
    const key = String(entry.dataKey ?? entry.value ?? "")
    const name = String(entry.value ?? "")
    const itemConfig = config.value[key] ?? config.value[name]
    return { id: `${key}-${name}`, color: entry.color, icon: itemConfig?.icon, label: itemConfig?.label ?? name }
  }),
)
</script>

<template>
  <div
    v-if="entries.length"
    data-slot="chart-legend"
    :class="
      cn(
        'flex flex-wrap items-center gap-x-4 gap-y-1 pt-3',
        align === 'center' && 'justify-center',
        align === 'right' && 'justify-end',
      )
    "
  >
    <span v-for="entry in entries" :key="entry.id" class="inline-flex items-center gap-1.5 text-muted-foreground">
      <component :is="entry.icon" v-if="entry.icon && !hideIcon" class="size-3.5 shrink-0" />
      <span v-else aria-hidden="true" class="size-2 shrink-0 rounded-[3px]" :style="{ background: entry.color }" />
      {{ entry.label }}
    </span>
  </div>
</template>
