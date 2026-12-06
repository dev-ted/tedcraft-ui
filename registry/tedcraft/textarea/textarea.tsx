"use client"

import * as React from "react"
import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea"

import { cn } from "@/lib/utils"

/*
  Behaviour comes from UI SDK (@ui-sdk/react/textarea, beta). Pin the version:
  the API may change before GA.
  Styling only uses semantic tokens from the theme, so swapping the theme restyles it.
*/

type ClassName<State> = string | ((state: State) => string | undefined) | undefined

function withBase<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

type TextareaProps = React.ComponentProps<typeof TextareaPrimitive>

function Textarea({ className, ...props }: TextareaProps) {
  return (
    <TextareaPrimitive
      className={withBase(
        cn(
          "flex min-h-20 w-full min-w-0 rounded-field border border-input bg-background px-3 py-2 text-base text-foreground md:text-sm",
          "field-sizing-content resize-y",
          "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
          "transition-[border-color,box-shadow] duration-(--duration-fast) ease-out",
          "outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring",
          "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:bg-muted"
        ),
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
export type { TextareaProps }
