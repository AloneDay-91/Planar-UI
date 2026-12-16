import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const cardVariants = cva(
  "group/card flex flex-col overflow-hidden rounded-[min(var(--radius-4xl),24px)] text-sm",
  {
    variants: {
      variant: {
        default: "border border-border bg-card text-card-foreground",
        secondary:
          "bg-input/50 text-secondary-foreground dark:bg-input/30",
        // Grey frame with the header on it and the body set in a paper panel (CardPanel).
        inset:
          "border border-border bg-secondary/70 text-card-foreground dark:bg-card",
      },
      size: {
        default: "gap-5 py-5",
        sm: "gap-4 py-4",
      },
    },
    compoundVariants: [
      // The frame is only a 4px rim around the panel: header and footer pad themselves.
      { variant: "inset", class: "gap-0 p-1" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Card({
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-variant={variant}
      className={cn(cardVariants({ size, variant }), className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid items-start gap-1.5 px-5 has-data-[slot=card-action]:grid-cols-[1fr_auto]",
        "group-data-[variant=inset]/card:min-h-9 group-data-[variant=inset]/card:items-center group-data-[variant=inset]/card:px-4 group-data-[variant=inset]/card:py-2",
        "group-data-[variant=inset]/card:group-data-[size=sm]/card:px-3 group-data-[variant=inset]/card:group-data-[size=sm]/card:py-1.5",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-sm font-medium",
        "group-data-[variant=inset]/card:flex group-data-[variant=inset]/card:items-center group-data-[variant=inset]/card:gap-1.5 group-data-[variant=inset]/card:font-sans group-data-[variant=inset]/card:text-xs group-data-[variant=inset]/card:font-normal group-data-[variant=inset]/card:text-muted-foreground",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 group-data-[variant=inset]/card:[&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 flex items-center gap-1 self-start justify-self-end",
        "group-data-[variant=inset]/card:-my-1 group-data-[variant=inset]/card:-me-1.5 group-data-[variant=inset]/card:self-center",
        className
      )}
      {...props}
    />
  )
}

function CardPanel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-panel"
      className={cn(
        "flex flex-col gap-4 rounded-[calc(min(var(--radius-4xl),24px)-4px)] bg-background p-4 text-foreground ring-1 ring-border dark:bg-secondary/40",
        "group-data-[size=sm]/card:gap-3 group-data-[size=sm]/card:p-3",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-5 group-data-[variant=inset]/card:px-4", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center px-5",
        "group-data-[variant=inset]/card:px-4 group-data-[variant=inset]/card:py-2.5 group-data-[variant=inset]/card:text-xs group-data-[variant=inset]/card:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardAction,
  CardPanel,
  CardContent,
  cardVariants,
}
