import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/*
  A plain element, no UI SDK behaviour.
  Styling only uses semantic tokens from the theme, so swapping the theme restyles it.
  success and warning show their colour on a dot, not the text: those colours are too
  light to read as text on the page.
*/
const badgeVariants = cva(
  [
    "inline-flex w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap",
    "rounded-button border px-2.5 py-0.5 text-xs leading-4 font-medium",
    "transition-[color,background-color,border-color,box-shadow] duration-(--duration-fast) ease-out",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "[&>svg]:pointer-events-none [&>svg]:size-3 [&>svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/80",
        outline: "border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        brand: "border-transparent bg-brand text-brand-foreground [a&]:hover:bg-brand/90",
        highlight: "border-transparent bg-highlight text-highlight-foreground [a&]:hover:bg-highlight/90",
        success: "border-border text-foreground before:size-1.5 before:rounded-full before:bg-success",
        warning: "border-border text-foreground before:size-1.5 before:rounded-full before:bg-warning",
        destructive: "border-destructive/40 text-destructive [a&]:hover:bg-destructive/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant ?? "default"}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
export type { BadgeProps }
