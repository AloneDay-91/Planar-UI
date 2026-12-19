import { computed, inject, type ComputedRef, type InjectionKey } from "vue"

/** "bar": full-width panel under the menu bar. "panel": floating popover that morphs between triggers. */
export type NavigationMenuVariant = "bar" | "panel"

export const navigationMenuVariantKey: InjectionKey<ComputedRef<NavigationMenuVariant>> =
  Symbol("NavigationMenuVariant")

export function useNavigationMenuVariant() {
  return inject(navigationMenuVariantKey, computed(() => "bar" as const))
}

export function variantClass(variant: NavigationMenuVariant, bar: string, panel: string) {
  return variant === "panel" ? panel : bar
}
