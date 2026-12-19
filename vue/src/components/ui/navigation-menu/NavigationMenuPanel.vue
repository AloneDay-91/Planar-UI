<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useNavigationMenuVariant, variantClass } from "./context"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const variant = useNavigationMenuVariant()
</script>

<template>
  <div
    data-slot="navigation-menu-panel"
    :class="
      cn(
        'mx-auto grid',
        variantClass(
          variant,
          'min-h-72 w-full grid-cols-2 gap-10 px-6 pt-12 pb-16 md:px-12',
          'w-[min(42rem,calc(100vw-2rem))] grid-cols-1 gap-8 p-5 md:grid-cols-[11rem_minmax(0,1fr)]',
        ),
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
