<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"
import {
  NavigationMenuContent,
  useForwardPropsEmits,
  type NavigationMenuContentEmits,
  type NavigationMenuContentProps,
} from "reka-ui"

import { cn } from "@/lib/utils"
import { useNavigationMenuVariant, variantClass } from "./context"

const props = defineProps<NavigationMenuContentProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<NavigationMenuContentEmits>()

const variant = useNavigationMenuVariant()

// Panel: contents stack in the Viewport, which sizes itself to the open one;
// Reka's data-motion says which side the next panel comes from.
const panelClass =
  "absolute top-0 left-0 w-max duration-(--duration) ease-(--easing) data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in-0 data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out-0 data-[motion=from-end]:slide-in-from-right-6 data-[motion=from-start]:slide-in-from-left-6 data-[motion=to-end]:slide-out-to-right-6 data-[motion=to-start]:slide-out-to-left-6"

const delegated = computed(() => {
  const { class: _class, ...rest } = props
  return rest
})
const forwarded = useForwardPropsEmits(delegated, emits)
</script>

<template>
  <NavigationMenuContent
    data-slot="navigation-menu-content"
    v-bind="forwarded"
    :class="cn(variantClass(variant, 'w-full', panelClass), props.class)"
  >
    <slot />
  </NavigationMenuContent>
</template>
