<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <div
    data-slot="card-action"
    :class="
      cn(
        'col-start-2 row-span-2 row-start-1 flex items-center gap-1 self-start justify-self-end',
        'group-data-[variant=inset]/card:-my-1 group-data-[variant=inset]/card:-me-1.5 group-data-[variant=inset]/card:self-center',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
