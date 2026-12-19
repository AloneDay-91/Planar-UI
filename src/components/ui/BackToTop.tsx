"use client"

import * as React from "react"
import { ArrowUpIcon } from "lucide-react"

import { Button } from "@/components/ui/Button"
import type { ButtonVariantProps } from "@/components/ui/button-variants"
import { cn } from "@/lib/utils"

type ButtonProps = React.ComponentProps<typeof Button>

/**
 * A floating button that fades in once the page has scrolled past `threshold`
 * pixels, and scrolls back to the top on click. Without children it is an icon
 * button; with children it shows a label.
 */
function BackToTop({
  threshold = 400,
  label = "Back to top",
  smooth = true,
  variant = "outline",
  size,
  className,
  children,
  onClick,
  ...props
}: ButtonProps &
  ButtonVariantProps & {
    /** Scroll distance, in px, after which the button shows. 0 keeps it shown. */
    threshold?: number
    /** Accessible name of the icon button. */
    label?: string
    /** Animates the scroll. Always instant when the user prefers reduced motion. */
    smooth?: boolean
  }) {
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    // Same value means no re-render, so reading scrollY on each event is cheap.
    const update = () => setVisible(window.scrollY >= threshold)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [threshold])

  function scrollToTop(event: Parameters<NonNullable<ButtonProps["onClick"]>>[0]) {
    onClick?.(event)
    if (event.defaultPrevented) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: smooth && !reduce ? "smooth" : "instant" })
  }

  const iconOnly = children === undefined

  return (
    <Button
      data-slot="back-to-top"
      data-visible={visible ? "" : undefined}
      variant={variant}
      size={size ?? (iconOnly ? "icon-lg" : "default")}
      aria-label={iconOnly ? label : undefined}
      // Hidden, it leaves the tab order and the accessibility tree.
      inert={!visible}
      onClick={scrollToTop}
      className={cn(
        "fixed end-4 bottom-4 z-40 shadow-md transition-[opacity,translate,color,background-color,border-color,box-shadow] duration-200 ease-out sm:end-6 sm:bottom-6 motion-reduce:transition-none",
        // Outline is translucent; over page content a floating button needs a solid surface.
        variant === "outline" &&
          "bg-background hover:bg-muted dark:bg-background dark:hover:bg-muted",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        className
      )}
      {...props}
    >
      <ArrowUpIcon aria-hidden data-icon={iconOnly ? undefined : "inline-start"} />
      {children}
    </Button>
  )
}

export { BackToTop }
