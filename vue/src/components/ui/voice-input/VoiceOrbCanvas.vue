<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { createVoiceOrb, VOICE_ORB_COLORS, type VoiceOrb, type VoiceOrbLevels } from "./voice-orb"

/**
 * Grainy shader orb that breathes, warps and speeds up with the voice.
 * `getLevels` is read every frame; the orb smooths the values itself.
 */
const props = withDefaults(
  defineProps<{
    getLevels: () => VoiceOrbLevels
    mode: "idle" | "active" | "paused"
    colors?: readonly string[]
    class?: HTMLAttributes["class"]
  }>(),
  { colors: () => VOICE_ORB_COLORS },
)

const canvas = ref<HTMLCanvasElement | null>(null)
const supported = ref(true)
let orb: VoiceOrb | null = null
let raf = 0

onMounted(() => {
  if (!canvas.value) return
  orb = createVoiceOrb(canvas.value, props.colors)
  if (!orb) {
    supported.value = false
    return
  }
  orb.setMode(props.mode)
  const pump = () => {
    orb?.setLevels(props.getLevels())
    raf = window.requestAnimationFrame(pump)
  }
  raf = window.requestAnimationFrame(pump)
})

onBeforeUnmount(() => {
  window.cancelAnimationFrame(raf)
  orb?.destroy()
  orb = null
})

watch(() => props.mode, (mode) => orb?.setMode(mode))
watch(() => props.colors, (colors) => orb?.setColors(colors))

/** Soft CSS gradients for browsers without WebGL. */
const fallbackStyle = computed(() => {
  const [c0, c1, c2, c3, c4] = props.colors
  return {
    background: [
      `radial-gradient(circle at 20% 50%, ${c0}, transparent 55%)`,
      `radial-gradient(circle at 38% 12%, ${c1}, transparent 50%)`,
      `radial-gradient(circle at 72% 40%, ${c2}, transparent 60%)`,
      `radial-gradient(circle at 78% 85%, ${c3}, transparent 50%)`,
      `radial-gradient(circle at 45% 95%, ${c4}, transparent 55%)`,
      c2,
    ].join(", "),
  }
})
</script>

<template>
  <canvas
    v-if="supported"
    ref="canvas"
    aria-hidden="true"
    data-slot="voice-input-orb"
    :class="cn('size-48', props.class)"
  />
  <div
    v-else
    aria-hidden="true"
    data-slot="voice-input-orb"
    :data-mode="mode"
    :class="
      cn(
        'size-44 rounded-full transition-transform duration-300 data-[mode=active]:scale-105 data-[mode=active]:animate-pulse',
        props.class,
      )
    "
    :style="fallbackStyle"
  />
</template>
