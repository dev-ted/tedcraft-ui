"use client"

import * as React from "react"
import {
  Progress as ProgressPrimitive,
  ProgressIndicator,
  ProgressLabel as ProgressLabelPrimitive,
  ProgressTrack,
  ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/react/progress"

import { cn } from "@/lib/utils"

/*
  Behaviour comes from UI SDK (@ui-sdk/react/progress, beta). Pin the version:
  the API may change before GA.
  Styling only uses semantic tokens from the theme, so swapping the theme restyles it.
  The bar is the brand fill (teal in Interflect). Teal is 2.5:1 against the page, so
  show the value as text too (ProgressValue or the label) rather than relying on the bar.
*/

type ClassName<State> = string | ((state: State) => string | undefined) | undefined

function withBase<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

type ProgressProps = Omit<React.ComponentProps<typeof ProgressPrimitive>, "children"> & {
  children?: React.ReactNode
}

/** The root. Put ProgressLabel and ProgressValue inside it; the bar is drawn after them. UI SDK sets the fill width. */
function Progress({ className, children, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive
      className={withBase(
        "grid w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2",
        className
      )}
      {...props}
    >
      {children}
      <ProgressTrack className="col-span-2 h-2 w-full overflow-hidden rounded-button bg-muted">
        <ProgressIndicator
          className={cn(
            "h-full rounded-button bg-brand",
            "transition-[width] duration-(--duration-slow) ease-out",
            "data-indeterminate:w-full data-indeterminate:animate-pulse motion-reduce:data-indeterminate:animate-none"
          )}
        />
      </ProgressTrack>
    </ProgressPrimitive>
  )
}

type ProgressLabelProps = React.ComponentProps<typeof ProgressLabelPrimitive>

function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <ProgressLabelPrimitive
      className={withBase("text-sm leading-5 font-medium text-foreground", className)}
      {...props}
    />
  )
}

type ProgressValueProps = React.ComponentProps<typeof ProgressValuePrimitive>

function ProgressValue({ className, ...props }: ProgressValueProps) {
  return (
    <ProgressValuePrimitive
      className={withBase(
        "col-start-2 justify-self-end font-mono text-sm leading-5 text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export { Progress, ProgressLabel, ProgressValue }
export type { ProgressProps, ProgressLabelProps, ProgressValueProps }
