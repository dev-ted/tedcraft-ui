"use client"

import * as React from "react"
import { Label as LabelPrimitive } from "@ui-sdk/react/label"

import { cn } from "@/lib/utils"

/*
  Behaviour comes from UI SDK (@ui-sdk/react/label). UI SDK marks Label as
  experimental in 0.1.0-beta.24, so its API is the most likely to change. Pin the version.
  Inside a Field, use FieldLabel instead (stable).
  Styling only uses semantic tokens from the theme, so swapping the theme restyles it.
*/

type LabelProps = React.ComponentProps<typeof LabelPrimitive>

function Label({ className, ...props }: LabelProps) {
  return (
    <LabelPrimitive
      className={cn(
        "inline-flex items-center gap-2 text-sm leading-5 font-medium text-foreground",
        "has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }
export type { LabelProps }
