<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <!-- The page body under a header in SidebarInset. With variant="inset-panel" it becomes the paper card. -->
  <div
    data-slot="sidebar-panel"
    :class="
      cn(
        // Children keep their height and the panel scrolls, instead of squeezing them.
        'flex min-h-0 flex-1 flex-col overflow-y-auto *:shrink-0',
        // Matched on the wrapper, since the panel is not a sibling of the sidebar.
        'md:group-has-[[data-slot=sidebar][data-variant=inset-panel]]/sidebar-wrapper:mb-2 md:group-has-[[data-slot=sidebar][data-variant=inset-panel]]/sidebar-wrapper:rounded-[min(var(--radius-4xl),24px)] md:group-has-[[data-slot=sidebar][data-variant=inset-panel]]/sidebar-wrapper:bg-background md:group-has-[[data-slot=sidebar][data-variant=inset-panel]]/sidebar-wrapper:border md:group-has-[[data-slot=sidebar][data-variant=inset-panel]]/sidebar-wrapper:border-border',
        // Gap on the outer edge; on the sidebar edge only once it slides away.
        'md:group-has-[[data-slot=sidebar][data-variant=inset-panel][data-side=left]]/sidebar-wrapper:me-2',
        'md:group-has-[[data-slot=sidebar][data-variant=inset-panel][data-side=right]]/sidebar-wrapper:ms-2',
        'md:group-has-[[data-slot=sidebar][data-variant=inset-panel][data-side=left][data-collapsible=offcanvas]]/sidebar-wrapper:ms-2',
        'md:group-has-[[data-slot=sidebar][data-variant=inset-panel][data-side=right][data-collapsible=offcanvas]]/sidebar-wrapper:me-2',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
