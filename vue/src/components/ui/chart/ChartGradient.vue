<script setup lang="ts">
/**
 * Vertical fade for area fills. Unovis draws in its own <svg>, so the gradient
 * lives in a zero-size <svg> of its own: place it inside <Chart>, beside the
 * container, and reference it as `url(#id)` (for example VisArea's `color`).
 */
withDefaults(
  defineProps<{
    id: string
    /** Usually chartColor("<key>"). */
    color: string
    /** Opacity at the top. */
    from?: number
    /** Opacity at the bottom. */
    to?: number
  }>(),
  { from: 0.3, to: 0 },
)
</script>

<template>
  <svg data-slot="chart-gradient" aria-hidden="true" width="0" height="0" class="pointer-events-none absolute size-0 overflow-hidden">
    <defs>
      <linearGradient :id="id" x1="0" y1="0" x2="0" y2="1">
        <!-- style, not the stop-color attribute: presentation attributes don't resolve var(). -->
        <stop offset="0%" :style="{ stopColor: color, stopOpacity: from }" />
        <stop offset="100%" :style="{ stopColor: color, stopOpacity: to }" />
      </linearGradient>
    </defs>
  </svg>
</template>
