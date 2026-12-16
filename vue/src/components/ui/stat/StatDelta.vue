<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"
import { ArrowDownRight, ArrowUpRight, Minus } from "@lucide/vue"

import { cn } from "@/lib/utils"
import type { StatIntent, StatTrend } from "."

const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes["class"]
    trend?: StatTrend
    /** Which colour reads as good. Defaults to the trend: up is jade, down is crimson. */
    intent?: StatIntent
    /** badge: tinted pill. text: ink only, to sit in a sentence ("+18.4% vs. prior period"). */
    variant?: "badge" | "text"
    srLabel?: string
  }>(),
  { trend: "neutral", variant: "badge" }
)

const trendIcon = { up: ArrowUpRight, down: ArrowDownRight, neutral: Minus }
const trendLabel: Record<StatTrend, string> = { up: "Up", down: "Down", neutral: "No change" }

const icon = computed(() => trendIcon[props.trend])
const label = computed(() => props.srLabel ?? trendLabel[props.trend])
const tone = computed(
  () => props.intent ?? (props.trend === "up" ? "positive" : props.trend === "down" ? "negative" : "neutral")
)
</script>

<template>
  <span
    data-slot="stat-delta"
    :data-trend="trend"
    :data-variant="variant"
    :class="
      cn(
        'inline-flex w-fit items-center gap-0.5 text-xs font-medium tabular-nums',
        variant === 'badge' && 'rounded-2xl px-1.5 py-0.5',
        variant === 'badge' && tone === 'positive' && 'bg-jade-wash text-jade-ink',
        variant === 'badge' && tone === 'negative' && 'bg-crimson-wash text-crimson-ink',
        variant === 'badge' && tone === 'neutral' && 'bg-secondary text-secondary-foreground',
        variant === 'text' && 'gap-1',
        variant === 'text' && tone === 'positive' && 'text-jade-ink',
        variant === 'text' && tone === 'negative' && 'text-crimson-ink',
        variant === 'text' && tone === 'neutral' && 'text-muted-foreground',
        props.class,
      )
    "
  >
    <component :is="icon" aria-hidden="true" class="size-3" />
    <span class="sr-only">{{ label }} </span>
    <slot />
  </span>
</template>
