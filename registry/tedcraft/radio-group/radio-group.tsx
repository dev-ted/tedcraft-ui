"use client"

import * as React from "react"
import {
  Radio as RadioPrimitive,
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator,
} from "@ui-sdk/react/radio"

import { cn } from "@/lib/utils"

/*
  Behaviour comes from UI SDK (@ui-sdk/react/radio, beta). Pin the version:
  the API may change before GA.
  Styling only uses semantic tokens from the theme, so swapping the theme restyles it.
  The checked ring and dot are primary, not brand: a state change needs 3:1 against
  the page, and a light teal fill doesn't reach it.
*/

type ClassName<State> = string | ((state: State) => string | undefined) | undefined

function withBase<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

type RadioGroupProps = React.ComponentProps<typeof RadioGroupPrimitive>

function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive
      className={withBase("flex flex-col gap-3", className)}
      {...props}
    />
  )
}

type RadioProps = React.ComponentProps<typeof RadioPrimitive>

function Radio({ className, ...props }: RadioProps) {
  return (
    <RadioPrimitive
      className={withBase(
        cn(
          // Radios are circles by convention, whatever the theme's radii
          "peer inline-flex size-4.5 shrink-0 items-center justify-center rounded-full border border-input bg-background",
          "transition-[border-color,box-shadow] duration-(--duration-fast) ease-out",
          "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "data-checked:border-primary",
          "aria-invalid:border-destructive",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50"
        ),
        className
      )}
      {...props}
    >
      <RadioIndicator
        className={cn(
          "block size-2 rounded-full bg-primary",
          "transition-[opacity,scale] duration-(--duration-fast) ease-out",
          "data-starting-style:scale-0 data-starting-style:opacity-0 data-ending-style:scale-0 data-ending-style:opacity-0"
        )}
      />
    </RadioPrimitive>
  )
}

export { RadioGroup, Radio }
export type { RadioGroupProps, RadioProps }
