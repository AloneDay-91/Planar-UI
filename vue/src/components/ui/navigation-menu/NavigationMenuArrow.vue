<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/**
 * Panel variant: a notch on the popup's top edge, under the open trigger.
 * Its position comes from --navigation-menu-arrow-x, set by NavigationMenuPositioner.
 */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()

const arrowClassName =
  "absolute top-[-6px] left-(--navigation-menu-arrow-x) z-10 block h-1.5 w-3 -translate-x-1/2 overflow-clip transition-[left] duration-(--duration) ease-(--easing) in-data-instant:transition-none before:absolute before:bottom-0 before:left-1/2 before:block before:size-2 before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-border before:bg-popover before:content-['']"
</script>

<template>
  <span
    data-slot="navigation-menu-arrow"
    data-side="bottom"
    aria-hidden="true"
    :class="cn(arrowClassName, props.class)"
  />
</template>
