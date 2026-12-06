"use client"

import * as React from "react"
import {
  Checkbox as CheckboxPrimitive,
  CheckboxGroup as CheckboxGroupPrimitive,
  CheckboxIndicator,
} from "@ui-sdk/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/*
  Behaviour comes from UI SDK (@ui-sdk/react/checkbox, beta). Pin the version:
  the API may change before GA.
  Styling only uses semantic tokens from the theme, so swapping the theme restyles it.
  The checked fill is primary, not brand: a state change needs 3:1 against the page,
  and a light teal fill doesn't reach it.
*/

type ClassName<State> = string | ((state: State) => string | undefined) | undefined

function withBase<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive>

function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive
      className={withBase(
        cn(
          // Corner radius follows the field radius, so a square theme gives square boxes
          "peer inline-flex size-4.5 shrink-0 items-center justify-center rounded-[calc(var(--radius-field)*0.4)]",
          "border border-input bg-background text-primary-foreground",
          "transition-[background-color,border-color,box-shadow] duration-(--duration-fast) ease-out",
          "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary",
          "aria-invalid:border-destructive",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50"
        ),
        className
      )}
      {...props}
    >
      <CheckboxIndicator
        className={cn(
          "flex items-center justify-center text-current",
          "transition-[opacity,scale] duration-(--duration-fast) ease-out",
          "data-starting-style:scale-50 data-starting-style:opacity-0 data-ending-style:scale-50 data-ending-style:opacity-0",
          "[&>svg]:size-3.5"
        )}
      >
        <CheckIcon strokeWidth={3} className="in-data-indeterminate:hidden" aria-hidden="true" />
        <MinusIcon strokeWidth={3} className="not-in-data-indeterminate:hidden" aria-hidden="true" />
      </CheckboxIndicator>
    </CheckboxPrimitive>
  )
}

type CheckboxGroupProps = React.ComponentProps<typeof CheckboxGroupPrimitive>

function CheckboxGroup({ className, ...props }: CheckboxGroupProps) {
  return (
    <CheckboxGroupPrimitive
      className={withBase("flex flex-col gap-3", className)}
      {...props}
    />
  )
}

export { Checkbox, CheckboxGroup }
export type { CheckboxProps, CheckboxGroupProps }
