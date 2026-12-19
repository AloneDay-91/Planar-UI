<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"
import { injectNavigationMenuContext } from "reka-ui"

import { cn } from "@/lib/utils"
import { useNavigationMenuVariant, variantClass } from "./context"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const menu = injectNavigationMenuContext()
const open = computed(() => !!menu.modelValue.value)
const variant = useNavigationMenuVariant()
</script>

<template>
  <div
    data-slot="navigation-menu-popup"
    :data-state="open ? 'open' : 'closed'"
    :class="
      cn(
        variantClass(
          variant,
          'relative z-10 w-full overflow-hidden border-b border-transparent bg-background text-foreground duration-150 data-[state=open]:border-border data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1 data-[state=closed]:animate-out data-[state=closed]:fade-out-0',
          'relative origin-[var(--navigation-menu-arrow-x,0)_top] rounded-4xl border border-border bg-popover text-popover-foreground shadow-lg outline-none duration-150 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:hidden',
        ),
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
