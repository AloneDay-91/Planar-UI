<script setup lang="ts">
import { computed, nextTick, ref, watch, type HTMLAttributes } from "vue"
import { useResizeObserver } from "@vueuse/core"
import { injectNavigationMenuContext } from "reka-ui"

import { cn } from "@/lib/utils"
import { useNavigationMenuVariant, variantClass } from "./context"

/**
 * Bar: pins the popup full width under the menu bar; `side`, `align`,
 * `sideOffset` and `collisionPadding` are written as data attributes only.
 * Panel: places the popup under the open trigger (aligned by `align`, kept
 * `collisionPadding` px inside the window) and glides between triggers.
 */
const props = defineProps<{
  class?: HTMLAttributes["class"]
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  sideOffset?: number
  collisionPadding?: number
}>()

const barClassName = "absolute! top-full! left-0! z-50 w-full max-w-none transform-none!"
// The ::before strip bridges the gap to the trigger, so the pointer can cross it.
const panelClassName =
  "absolute z-50 w-max transition-[left] duration-(--duration) ease-(--easing) before:absolute before:inset-x-0 before:-top-2 before:h-2 before:content-[''] data-instant:transition-none"

const menu = injectNavigationMenuContext()
const variant = useNavigationMenuVariant()
const open = computed(() => !!menu.modelValue.value)
const side = computed(() => props.side ?? "bottom")
const align = computed(() => props.align ?? "start")
const sideOffset = computed(() => props.sideOffset ?? (variant.value === "panel" ? 8 : 0))
const collisionPadding = computed(() => props.collisionPadding ?? (variant.value === "panel" ? 12 : 0))

const el = ref<HTMLElement>()
const position = ref<{ left: number; arrow: number }>()
// No glide on the first frame after opening: the popup appears in place.
const instant = ref(true)

function update() {
  const trigger = menu.activeTrigger.value
  const root = menu.rootNavigationMenu.value
  if (variant.value !== "panel" || !trigger || !root || !el.value) return
  const rootRect = root.getBoundingClientRect()
  const rect = trigger.getBoundingClientRect()
  const width = el.value.offsetWidth
  const start = rect.left - rootRect.left
  let left = align.value === "start" ? start : align.value === "end" ? start + rect.width - width : start + rect.width / 2 - width / 2
  const max = document.documentElement.clientWidth - collisionPadding.value - width - rootRect.left
  left = Math.max(collisionPadding.value - rootRect.left, Math.min(left, max))
  position.value = { left: Math.round(left), arrow: Math.round(start + rect.width / 2 - left) }
}

watch(
  () => menu.modelValue.value,
  (value, previous) => {
    instant.value = !previous
    nextTick(() => requestAnimationFrame(update))
    if (!value) position.value = undefined
  },
)
useResizeObserver(el, update)

const panelStyle = computed(() => ({
  "--duration": "0.28s",
  "--easing": "cubic-bezier(0.22, 1, 0.36, 1)",
  top: `calc(100% + ${sideOffset.value}px)`,
  left: position.value ? `${position.value.left}px` : undefined,
  "--navigation-menu-arrow-x": position.value ? `${position.value.arrow}px` : undefined,
  visibility: open.value && !position.value ? ("hidden" as const) : undefined,
}))
</script>

<template>
  <div
    ref="el"
    data-slot="navigation-menu-positioner"
    :data-side="side"
    :data-align="align"
    :data-state="open ? 'open' : 'closed'"
    :data-instant="instant ? '' : undefined"
    :style="variant === 'panel' ? panelStyle : undefined"
    :class="
      cn(
        variantClass(variant, barClassName, panelClassName),
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
