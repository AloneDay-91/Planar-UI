<script setup lang="ts">
import { computed, provide, type HTMLAttributes } from "vue"
import {
  NavigationMenuRoot,
  useForwardPropsEmits,
  type NavigationMenuRootEmits,
  type NavigationMenuRootProps,
} from "reka-ui"

import { cn } from "@/lib/utils"
import { navigationMenuVariantKey, type NavigationMenuVariant } from "./context"

const props = withDefaults(
  defineProps<
    NavigationMenuRootProps & {
      class?: HTMLAttributes["class"]
      /** "bar": full-width panel under the bar. "panel": floating popover that morphs between triggers. */
      variant?: NavigationMenuVariant
    }
  >(),
  {
    variant: "bar",
    // Base UI's `delay` of 0: panels open as soon as the pointer reaches a trigger.
    delayDuration: 0,
    as: "nav",
    orientation: "horizontal",
    skipDelayDuration: 300,
    unmountOnHide: true,
  },
)
const emits = defineEmits<NavigationMenuRootEmits>()

const delegated = computed(() => {
  const { class: _class, variant: _variant, ...rest } = props
  return rest
})
const forwarded = useForwardPropsEmits(delegated, emits)

provide(navigationMenuVariantKey, computed(() => props.variant))
</script>

<template>
  <NavigationMenuRoot
    v-slot="slotProps"
    data-slot="navigation-menu"
    :data-variant="variant"
    v-bind="forwarded"
    :class="cn('group/navigation-menu relative flex w-full flex-col', props.class)"
  >
    <slot v-bind="slotProps" />
  </NavigationMenuRoot>
</template>
