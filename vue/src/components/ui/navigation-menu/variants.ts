import { cva, type VariantProps } from "class-variance-authority"

export const navigationMenuTriggerStyle = cva(
  "-mx-2 -my-1 cursor-pointer rounded-4xl px-2 py-1 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:text-foreground"
)

export const navigationMenuPanelTriggerStyle = cva(
  "inline-flex h-8 cursor-pointer items-center gap-1 rounded-4xl px-3 text-sm text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground"
)

export const navigationMenuLinkVariants = cva(
  "inline-flex items-center gap-2 rounded-4xl text-foreground transition-colors outline-none hover:text-muted-foreground focus-visible:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        default: "text-sm",
        featured: "text-lg font-normal",
        muted:
          "-mx-2 -my-1 px-2 py-1 text-sm text-muted-foreground hover:text-foreground focus-visible:text-foreground",
        pill: "h-8 rounded-4xl px-3 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground",
        item: "w-full flex-col items-start gap-1 rounded-4xl p-3 text-left text-sm leading-snug hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export type NavigationMenuLinkVariantProps = VariantProps<typeof navigationMenuLinkVariants>
