<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"
import { NavigationMenuViewport, type NavigationMenuViewportProps } from "reka-ui"

import { cn } from "@/lib/utils"
import { useNavigationMenuVariant, variantClass } from "./context"

const props = defineProps<NavigationMenuViewportProps & { class?: HTMLAttributes["class"] }>()

const variant = useNavigationMenuVariant()

const delegated = computed(() => {
  const { class: _class, ...rest } = props
  return rest
})
</script>

<template>
  <NavigationMenuViewport
    data-slot="navigation-menu-viewport"
    v-bind="delegated"
    :class="
      cn(
        'relative overflow-hidden',
        variantClass(
          variant,
          'w-full',
          'h-(--reka-navigation-menu-viewport-height) w-(--reka-navigation-menu-viewport-width) rounded-[inherit] transition-[width,height] duration-(--duration) ease-(--easing)',
        ),
        props.class,
      )
    "
  />
</template>
