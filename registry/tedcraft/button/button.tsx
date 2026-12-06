"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@ui-sdk/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/*
  Behaviour comes from UI SDK (@ui-sdk/react/button, beta). Pin the version:
  the API may change before GA.
  Styling only uses semantic tokens from the theme, so swapping the theme restyles it.
*/
const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-button font-sans font-medium select-none",
    "transition-[color,background-color,border-color,box-shadow,scale] duration-(--duration-fast) ease-out",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "not-data-disabled:not-data-pending:active:scale-(--press-scale)",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pending:cursor-wait",
    // Pending content: mark children with data-show="idle" or data-show="pending"
    "[&:not([data-pending])_[data-show=pending]]:hidden [&[data-pending]_[data-show=idle]]:hidden",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground not-data-disabled:hover:bg-primary/90",
        secondary:
          "bg-secondary text-secondary-foreground not-data-disabled:hover:bg-secondary/80",
        outline:
          "border border-input bg-background text-foreground not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground",
        ghost:
          "text-foreground not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground",
        destructive:
          "border border-destructive/40 bg-background text-destructive not-data-disabled:hover:bg-destructive/10",
        accent:
          "bg-brand text-brand-foreground not-data-disabled:hover:bg-brand/90",
        link: "rounded-none text-brand-text underline-offset-4 not-data-disabled:hover:underline",
      },
      size: {
        sm: "h-8 px-3.5 text-sm has-[>svg]:px-3",
        default: "h-10 px-5 text-sm has-[>svg]:px-4",
        lg: "h-12 px-6 text-base has-[>svg]:px-5",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type ButtonProps = React.ComponentProps<typeof ButtonPrimitive> &
  VariantProps<typeof buttonVariants>

function Button({ className, variant, size, ...props }: ButtonProps) {
  const classes = buttonVariants({ variant, size })

  return (
    <ButtonPrimitive
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
      {...props}
    />
  )
}

export { Button, buttonVariants }
export type { ButtonProps }
