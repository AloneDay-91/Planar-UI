<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useSlots, watch, type HTMLAttributes } from "vue"
import { ArrowUp } from "@lucide/vue"

import { cn } from "@/lib/utils"
import { Button, type ButtonVariantProps } from "@/components/ui/button"

defineOptions({ inheritAttrs: false })

/**
 * A floating button that fades in once the page has scrolled past `threshold`
 * pixels, and scrolls back to the top on click. Without slot content it is an
 * icon button; with slot content it shows a label.
 */
const props = withDefaults(
  defineProps<{
    /** Scroll distance, in px, after which the button shows. 0 keeps it shown. */
    threshold?: number
    /** Accessible name of the icon button. */
    label?: string
    /** Animates the scroll. Always instant when the user prefers reduced motion. */
    smooth?: boolean
    variant?: ButtonVariantProps["variant"]
    size?: ButtonVariantProps["size"]
    class?: HTMLAttributes["class"]
  }>(),
  { threshold: 400, label: "Back to top", smooth: true, variant: "outline" }
)

const emit = defineEmits<{
  /** Runs before the scroll; call event.preventDefault() to cancel it. */
  click: [event: MouseEvent]
}>()

const slots = useSlots()
const iconOnly = computed(() => !slots.default)

const visible = ref(false)
function update() {
  visible.value = window.scrollY >= props.threshold
}

onMounted(() => {
  update()
  window.addEventListener("scroll", update, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener("scroll", update))
watch(() => props.threshold, update)

function scrollToTop(event: MouseEvent) {
  emit("click", event)
  if (event.defaultPrevented) return
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  window.scrollTo({ top: 0, behavior: props.smooth && !reduce ? "smooth" : "instant" })
}
</script>

<template>
  <!-- Hidden, it leaves the tab order and the accessibility tree (inert). -->
  <Button
    data-slot="back-to-top"
    :data-visible="visible ? '' : undefined"
    :variant="variant"
    :size="size ?? (iconOnly ? 'icon-lg' : 'default')"
    :aria-label="iconOnly ? label : undefined"
    :inert="!visible || undefined"
    v-bind="$attrs"
    :class="
      cn(
        'fixed end-4 bottom-4 z-40 shadow-md transition-[opacity,translate,color,background-color,border-color,box-shadow] duration-200 ease-out sm:end-6 sm:bottom-6 motion-reduce:transition-none',
        variant === 'outline' && 'bg-background hover:bg-muted dark:bg-background dark:hover:bg-muted',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
        props.class
      )
    "
    @click="scrollToTop"
  >
    <ArrowUp aria-hidden="true" :data-icon="iconOnly ? undefined : 'inline-start'" />
    <slot />
  </Button>
</template>
