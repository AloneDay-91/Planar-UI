<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <div
    data-slot="card-title"
    :class="
      cn(
        'font-heading text-sm font-medium',
        'group-data-[variant=inset]/card:flex group-data-[variant=inset]/card:items-center group-data-[variant=inset]/card:gap-1.5 group-data-[variant=inset]/card:font-sans group-data-[variant=inset]/card:text-xs group-data-[variant=inset]/card:font-normal group-data-[variant=inset]/card:text-muted-foreground',
        '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 group-data-[variant=inset]/card:[&_svg:not([class*=size-])]:size-3.5',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
