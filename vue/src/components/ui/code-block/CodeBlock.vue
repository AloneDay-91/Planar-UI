<script setup lang="ts">
import { computed, ref, type HTMLAttributes } from "vue"
import { ChevronDownIcon, FileCode2Icon, TerminalIcon } from "@lucide/vue"
import { highlight } from "sugar-high"
import { lang as resolveLanguage } from "sugar-high/lang"

import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { cn } from "@/lib/utils"

/**
 * Code on a muted frame with a header for the file name, the language and a
 * copy button. Highlighting is built in (sugar-high) for the language, given
 * or read from the title's extension. Use the default slot for another
 * highlighter, and the `#actions` slot for extra header buttons. `code` is
 * always what the copy button copies.
 */
const props = withDefaults(
  defineProps<{
    code: string
    /** File name or label in the header. The `#title` slot takes rich content. */
    title?: string
    /** Language to highlight, as a name, alias or extension: "tsx", "json", "bash". "plaintext" turns highlighting off. */
    language?: string
    lineNumbers?: boolean
    /** 1-based line numbers to mark, such as [2, 3]. */
    highlightLines?: number[]
    /** Wrap long lines instead of scrolling sideways. */
    wrap?: boolean
    /** Any CSS length. The body scrolls past it. */
    maxHeight?: string
    copyable?: boolean
    /** Fold the body past this many lines, with a button to show the rest. */
    collapseAfter?: number
    class?: HTMLAttributes["class"]
  }>(),
  { lineNumbers: false, wrap: false, copyable: true },
)

/** sugar-high colors tokens through `--sh-*` variables, mapped here to the status inks. */
const palette = cn(
  "[--sh-identifier:var(--foreground)] [--sh-jsxliterals:var(--foreground)]",
  "[--sh-keyword:var(--crimson-ink)] [--sh-string:var(--jade-ink)]",
  "[--sh-class:var(--orange-ink)] [--sh-entity:var(--indigo-ink)]",
  "[--sh-property:var(--cyan-ink)] [--sh-sign:var(--muted-foreground)]",
  "[--sh-comment:var(--muted-foreground)] [&_[class*=token--comment]]:italic",
)

const languageName = computed(() => {
  if (props.language) return props.language
  const title = props.title
  return title && title.includes(".") ? title.slice(title.lastIndexOf(".") + 1).toLowerCase() : undefined
})
const resolved = computed(() => (languageName.value ? resolveLanguage(languageName.value) : undefined))
const source = computed(() => props.code.replace(/\n$/, ""))
const plainLines = computed(() => source.value.split("\n"))
const htmlLines = computed(() =>
  resolved.value && resolved.value !== "plaintext"
    ? highlight(source.value, { lang: resolved.value }).split("\n")
    : null,
)
const marked = computed(() => new Set(props.highlightLines))
const label = computed(() => props.title ?? (props.language && !resolved.value ? props.language : undefined))
const icon = computed(() =>
  resolved.value === "shell" || resolved.value === "powershell" ? TerminalIcon : FileCode2Icon,
)
const expanded = ref(false)
const collapsible = computed(
  () => props.collapseAfter !== undefined && plainLines.value.length > props.collapseAfter + 2,
)
const collapsed = computed(() => collapsible.value && !expanded.value)
const hiddenLines = computed(() => plainLines.value.length - (props.collapseAfter ?? 0))
const bodyStyle = computed(() => {
  if (collapsed.value) return { maxHeight: `calc(${props.collapseAfter} * 1.25rem + 1.5rem)` }
  return props.maxHeight ? { maxHeight: props.maxHeight } : undefined
})
const digits = computed(() => String(plainLines.value.length).length)
</script>

<template>
  <div
    data-slot="code-block"
    :data-language="resolved"
    :class="cn('flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-1 text-xs', palette, props.class)"
  >
    <div
      v-if="$slots.title || $slots.actions || label || resolved || copyable"
      data-slot="code-block-header"
      class="flex h-8 shrink-0 items-center gap-2 ps-2.5 pe-0.5"
    >
      <template v-if="$slots.title || label">
        <component :is="icon" aria-hidden="true" class="size-3.5 shrink-0 text-muted-foreground" />
        <span class="min-w-0 truncate text-xs font-medium text-foreground/80"><slot name="title">{{ label }}</slot></span>
      </template>
      <span class="ms-auto flex items-center gap-1">
        <span
          v-if="resolved && resolved !== 'plaintext'"
          data-slot="code-block-language"
          class="px-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase"
        >{{ languageName }}</span>
        <slot name="actions" />
        <CopyButton v-if="copyable" :value="code" size="icon-xs" label="Copy code" />
      </span>
    </div>
    <div class="relative flex min-h-0 flex-col">
    <pre
      data-slot="code-block-body"
      :data-collapsed="collapsed ? '' : undefined"
      tabindex="0"
      :class="
        cn(
          'm-0 min-h-0 overflow-auto rounded-xl bg-background py-3 font-mono text-[12px] leading-5 text-foreground ring-1 ring-border outline-none [tab-size:2] focus-visible:ring-3 focus-visible:ring-ring/30',
          wrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre',
          collapsed && 'overflow-hidden',
        )
      "
      :style="bodyStyle"
    ><div v-if="$slots.default" class="px-3"><slot /></div><code v-else :class="cn('grid', wrap ? 'w-full' : 'w-max min-w-full', collapsed && '[mask-image:linear-gradient(to_bottom,black_35%,transparent_85%)]')"><span
      v-for="(line, index) in plainLines"
      :key="index"
      data-slot="code-block-line"
      :data-highlighted="marked.has(index + 1) ? '' : undefined"
      class="flex min-h-5 pe-3 data-highlighted:bg-primary/[0.06] data-highlighted:shadow-[inset_2px_0_0_var(--primary)]"
    ><span
      v-if="lineNumbers"
      aria-hidden="true"
      class="w-[calc(var(--digits)*1ch+1.5rem)] shrink-0 ps-3 pe-3 text-end text-muted-foreground/50 tabular-nums select-none"
      :style="{ '--digits': digits }"
    >{{ index + 1 }}</span><span v-else aria-hidden="true" class="w-3 shrink-0" /><span v-if="htmlLines" class="min-w-0" v-html="htmlLines[index]" /><span v-else class="min-w-0">{{ line || " " }}</span></span></code></pre>
    <Button
      v-if="collapsed"
      variant="outline"
      size="xs"
      class="absolute bottom-3 left-1/2 -translate-x-1/2 bg-background"
      @click="expanded = true"
    >
      Show {{ hiddenLines }} more lines
      <ChevronDownIcon data-icon="inline-end" />
    </Button>
    </div>
    <div v-if="collapsible && expanded" class="flex h-8 shrink-0 items-center justify-center">
      <Button variant="ghost" size="xs" class="text-muted-foreground" @click="expanded = false">
        Show less
        <ChevronDownIcon data-icon="inline-end" class="rotate-180" />
      </Button>
    </div>
  </div>
</template>
