<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <div
    data-slot="card-panel"
    :class="
      cn(
        'flex flex-col gap-4 rounded-[calc(min(var(--radius-4xl),24px)-4px)] bg-background p-4 text-foreground ring-1 ring-border dark:bg-secondary/40',
        'group-data-[size=sm]/card:gap-3 group-data-[size=sm]/card:p-3',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
