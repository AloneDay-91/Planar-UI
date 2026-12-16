<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"
import { SliderRange, SliderRoot, SliderThumb, SliderTrack, type SliderRootProps } from "reka-ui"

import { cn } from "@/lib/utils"

type SliderValue = number | number[]

interface Props extends Omit<SliderRootProps, "modelValue" | "defaultValue"> {
  /** A number for one thumb, an array for a range. Can be bound with `v-model`. */
  modelValue?: SliderValue | null
  defaultValue?: SliderValue
  /** Accessible name, put on the thumb (not the root) like the React version. */
  ariaLabel?: string
  ariaLabelledby?: string
  /** default: thin track and round thumb. block: tall well, the selection is a paper block with grips. */
  variant?: "default" | "block"
  /** Value in a bubble on each thumb: on hover, focus, and drag, or "always". Defaults to "always" for block. */
  tooltip?: boolean | "always"
  /** Print min and max under the ends of the track. Defaults to true for block. */
  showLimits?: boolean
  /** Text of the bubble. Defaults to the number in the user's locale. */
  formatTooltip?: (value: number) => string
  class?: HTMLAttributes["class"]
}

const props = withDefaults(defineProps<Props>(), { variant: "default", tooltip: undefined, showLimits: undefined })
const emit = defineEmits<{
  "update:modelValue": [value: SliderValue]
  valueCommit: [value: SliderValue]
}>()

const toArray = (value: SliderValue | null | undefined) =>
  value == null ? undefined : Array.isArray(value) ? value : [value]

// A number in gives a number back, like Base UI.
const scalar = computed(() => typeof (props.modelValue ?? props.defaultValue ?? 0) === "number")
const fromArray = (value: number[]): SliderValue => (scalar.value ? (value[0] ?? 0) : value)

const delegated = computed(() => {
  const {
    class: _class,
    modelValue: _modelValue,
    defaultValue: _defaultValue,
    ariaLabel: _ariaLabel,
    ariaLabelledby: _ariaLabelledby,
    tooltip: _tooltip,
    variant: _variant,
    showLimits: _showLimits,
    formatTooltip: _formatTooltip,
    ...rest
  } = props
  return rest
})

const rekaModel = computed(() => toArray(props.modelValue))
const rekaDefault = computed(() => toArray(props.defaultValue) ?? [props.min ?? 0])

function onUpdate(value: number[] | undefined) {
  if (value) emit("update:modelValue", fromArray(value))
}

const format = (value: number) => (props.formatTooltip ? props.formatTooltip(value) : value.toLocaleString())

const block = computed(() => props.variant === "block")
const tooltipMode = computed(() => props.tooltip ?? (block.value ? "always" : false))
const limits = computed(() => props.showLimits ?? block.value)

const tooltipClass = computed(() =>
  cn(
    "absolute left-1/2 -translate-x-1/2 font-medium whitespace-nowrap tabular-nums transition-[opacity,scale] duration-100",
    block.value
      ? // Badge shape (h-5 pill), one step under text-xs.
        "top-full mt-1.5 flex h-5 items-center rounded-2xl bg-primary px-1.5 text-[11px] text-primary-foreground"
      : "bottom-full mb-2 rounded-xl bg-popover px-2 py-1 text-xs text-popover-foreground shadow-lg ring-1 ring-foreground/5 dark:ring-foreground/10",
    // Beside the thumb on a vertical slider.
    "group-data-[orientation=vertical]/thumb:top-1/2 group-data-[orientation=vertical]/thumb:bottom-auto group-data-[orientation=vertical]/thumb:left-full group-data-[orientation=vertical]/thumb:my-0 group-data-[orientation=vertical]/thumb:ms-2 group-data-[orientation=vertical]/thumb:translate-x-0 group-data-[orientation=vertical]/thumb:-translate-y-1/2",
    tooltipMode.value !== "always" &&
      "scale-95 opacity-0 group-hover/thumb:scale-100 group-hover/thumb:opacity-100 group-focus-visible/thumb:scale-100 group-focus-visible/thumb:opacity-100 group-active/thumb:scale-100 group-active/thumb:opacity-100",
  ),
)

const trackClass = computed(() =>
  block.value
    ? "relative h-9 w-full rounded-xl bg-muted ring-1 ring-border ring-inset select-none dark:bg-input/30"
    : "relative h-1 w-full rounded-full bg-muted select-none",
)
const rangeClass = computed(() =>
  block.value
    ? "absolute top-0.5 h-[calc(100%-4px)] rounded-[10px] bg-background ring-1 ring-border select-none dark:bg-input dark:ring-foreground/10"
    : "absolute h-full rounded-full bg-primary select-none",
)
const thumbClass = computed(() =>
  block.value
    ? "group/thumb absolute top-1/2 block -translate-y-1/2 h-full w-4 cursor-ew-resize rounded-md outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/30"
    : "group/thumb absolute top-1/2 block -translate-y-1/2 size-4 cursor-pointer rounded-full bg-background ring-1 dark:bg-foreground ring-foreground/10 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/30 [&_input]:cursor-pointer",
)

// A limit steps aside while a value pill sits on top of it.
function near(a: number | undefined, b: number) {
  const span = Math.max((props.max ?? 100) - (props.min ?? 0), 1)
  return a !== undefined && Math.abs(a - b) / span < 0.1
}

// Block grips sit inside the selection: the first one of a range leans right, every other one leans left.
function leanClass(index: number, count: number) {
  if (!block.value) return ""
  return count > 1 && index === 0 ? "translate-x-1.5" : "-translate-x-1.5"
}
</script>

<template>
  <SliderRoot
    v-slot="slotProps"
    data-slot="slider"
    v-bind="delegated"
    :model-value="rekaModel"
    :default-value="rekaDefault"
    :data-variant="variant"
    :class="cn('flex w-full flex-col', block ? 'gap-1.5' : 'gap-2', props.class)"
    @update:model-value="onUpdate"
    @value-commit="(value) => emit('valueCommit', fromArray(value))"
  >
    <slot v-bind="slotProps">
      <div class="flex w-full items-center">
        <SliderTrack :class="trackClass">
          <SliderRange :class="rangeClass" />
          <SliderThumb
            v-for="(_, index) in slotProps.modelValue ?? rekaDefault"
            :key="index"
            :aria-label="ariaLabel"
            :aria-labelledby="ariaLabelledby"
            :class="thumbClass"
          >
            <span
              :class="
                cn(
                  'pointer-events-none absolute inset-0 flex items-center justify-center',
                  leanClass(index, (slotProps.modelValue ?? rekaDefault).length),
                )
              "
            >
              <span
                v-if="block"
                aria-hidden="true"
                class="h-3.5 w-0.5 rounded-full bg-muted-foreground/60 transition-colors group-hover/thumb:bg-foreground group-active/thumb:bg-foreground"
              />
              <span v-if="tooltipMode" aria-hidden="true" data-slot="slider-tooltip" :class="tooltipClass">
                {{ format((slotProps.modelValue ?? rekaDefault)[index] ?? 0) }}
              </span>
            </span>
          </SliderThumb>
        </SliderTrack>
      </div>
      <div
        v-if="limits"
        aria-hidden="true"
        data-slot="slider-limits"
        class="flex h-5 items-center justify-between text-[11px] text-muted-foreground tabular-nums"
      >
        <span
          :class="
            cn('transition-opacity', tooltipMode && near((slotProps.modelValue ?? rekaDefault)[0], min ?? 0) && 'opacity-0')
          "
        >
          {{ format(min ?? 0) }}
        </span>
        <span
          :class="
            cn(
              'transition-opacity',
              tooltipMode && near((slotProps.modelValue ?? rekaDefault).at(-1), max ?? 100) && 'opacity-0',
            )
          "
        >
          {{ format(max ?? 100) }}
        </span>
      </div>
    </slot>
  </SliderRoot>
</template>
