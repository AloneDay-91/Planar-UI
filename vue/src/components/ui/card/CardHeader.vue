<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <div
    data-slot="card-header"
    :class="
      cn(
        'grid items-start gap-1.5 px-5 has-data-[slot=card-action]:grid-cols-[1fr_auto]',
        'group-data-[variant=inset]/card:min-h-9 group-data-[variant=inset]/card:items-center group-data-[variant=inset]/card:px-4 group-data-[variant=inset]/card:py-2',
        'group-data-[variant=inset]/card:group-data-[size=sm]/card:px-3 group-data-[variant=inset]/card:group-data-[size=sm]/card:py-1.5',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
