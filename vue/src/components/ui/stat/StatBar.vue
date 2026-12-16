<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import type { StatBarColor } from "."

const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes["class"]
    /** Current value, between 0 and max. */
    value: number
    max?: number
    /** How many ticks the bar is cut into. */
    segments?: number
    color?: StatBarColor
    /** Accessible name of the meter. */
    label?: string
    /** Tooltip on hover and focus. `true` shows the percentage; pass a string for your own text. */
    tooltip?: boolean | string
  }>(),
  { max: 100, segments: 48, color: "primary" }
)

const barColor: Record<StatBarColor, string> = {
  primary: "bg-primary",
  indigo: "bg-indigo-solid",
  cyan: "bg-cyan-solid",
  jade: "bg-jade-solid",
  orange: "bg-orange-solid",
  crimson: "bg-crimson-solid",
}

const safeMax = computed(() => (props.max > 0 ? props.max : 100))
const clamped = computed(() => Math.min(Math.max(props.value, 0), safeMax.value))
const percent = computed(() => Math.round((clamped.value / safeMax.value) * 100))
const filled = computed(() => Math.round((clamped.value / safeMax.value) * props.segments))
</script>

<template>
  <Tooltip v-if="tooltip" :delay-duration="0">
    <!-- Focusable, so the tooltip also opens from the keyboard. -->
    <TooltipTrigger as-child>
      <div
        data-slot="stat-bar"
        role="meter"
        tabindex="0"
        :aria-label="label"
        :aria-valuemin="0"
        :aria-valuemax="safeMax"
        :aria-valuenow="clamped"
        :class="
          cn(
            // A taller hit area than the 12px ticks, so the tooltip is easy to reach.
            '-my-1 box-content flex h-3 w-full cursor-default items-stretch justify-between gap-px rounded-sm py-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/30',
            props.class,
          )
        "
      >
        <span
          v-for="i in segments"
          :key="i"
          aria-hidden="true"
          :data-filled="i <= filled ? '' : undefined"
          :class="cn('w-0.5 shrink-0 rounded-full', i <= filled ? barColor[color] : 'bg-border')"
        />
      </div>
    </TooltipTrigger>
    <TooltipContent side="top" class="tabular-nums">
      {{ tooltip === true ? `${percent}%` : tooltip }}
    </TooltipContent>
  </Tooltip>
  <div
    v-else
    data-slot="stat-bar"
    role="meter"
    :aria-label="label"
    :aria-valuemin="0"
    :aria-valuemax="safeMax"
    :aria-valuenow="clamped"
    :class="cn('flex h-3 w-full items-stretch justify-between gap-px', props.class)"
  >
    <span
      v-for="i in segments"
      :key="i"
      aria-hidden="true"
      :data-filled="i <= filled ? '' : undefined"
      :class="cn('w-0.5 shrink-0 rounded-full', i <= filled ? barColor[color] : 'bg-border')"
    />
  </div>
</template>
