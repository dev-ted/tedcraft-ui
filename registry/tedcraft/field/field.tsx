"use client"

import * as React from "react"
import {
  Field as FieldPrimitive,
  FieldControl,
  FieldDescription as FieldDescriptionPrimitive,
  FieldError as FieldErrorPrimitive,
  FieldGroup as FieldGroupPrimitive,
  FieldLabel as FieldLabelPrimitive,
  FieldLegend as FieldLegendPrimitive,
  FieldSet as FieldSetPrimitive,
  useFieldControl,
} from "@ui-sdk/react/field"

import { cn } from "@/lib/utils"

/*
  Behaviour comes from UI SDK (@ui-sdk/react/field, beta). Pin the version:
  the API may change before GA.
  Styling only uses semantic tokens from the theme, so swapping the theme restyles it.
*/

type ClassName<State> = string | ((state: State) => string | undefined) | undefined

function withBase<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

type FieldProps = React.ComponentProps<typeof FieldPrimitive> & {
  /** Stack the parts (vertical), or put a checkbox or switch beside its label (horizontal). */
  orientation?: "vertical" | "horizontal"
}

function Field({ className, orientation = "vertical", ...props }: FieldProps) {
  return (
    <FieldPrimitive
      data-orientation={orientation}
      className={withBase(
        cn(
          "group/field flex w-full min-w-0 gap-2",
          "data-[orientation=vertical]:flex-col",
          "data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:items-start data-[orientation=horizontal]:gap-3",
          // Line a checkbox or switch up with the first line of its label
          "data-[orientation=horizontal]:[&>[data-slot=checkbox]]:mt-px data-[orientation=horizontal]:[&>[data-slot=switch]]:-mt-0.5"
        ),
        className
      )}
      {...props}
    />
  )
}

/** Stacks a label and its description beside a checkbox or switch in a horizontal Field. */
function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-1", className)}
      {...props}
    />
  )
}

type FieldLabelProps = React.ComponentProps<typeof FieldLabelPrimitive>

function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <FieldLabelPrimitive
      className={withBase(
        cn(
          "flex w-fit items-center gap-2 text-sm leading-5 font-medium text-foreground select-none",
          "data-invalid:text-destructive",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50"
        ),
        className
      )}
      {...props}
    />
  )
}

type FieldDescriptionProps = React.ComponentProps<typeof FieldDescriptionPrimitive>

function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return (
    <FieldDescriptionPrimitive
      className={withBase(
        cn(
          "text-sm leading-5 text-muted-foreground data-disabled:opacity-50",
          "[&_a]:text-brand-text [&_a]:underline [&_a]:underline-offset-4"
        ),
        className
      )}
      {...props}
    />
  )
}

type FieldErrorProps = React.ComponentProps<typeof FieldErrorPrimitive>

function FieldError({ className, ...props }: FieldErrorProps) {
  return (
    <FieldErrorPrimitive
      className={withBase("text-sm leading-5 font-medium text-destructive", className)}
      {...props}
    />
  )
}

type FieldSetProps = React.ComponentProps<typeof FieldSetPrimitive>

function FieldSet({ className, ...props }: FieldSetProps) {
  return (
    <FieldSetPrimitive
      className={withBase(
        cn(
          "m-0 flex min-w-0 flex-col gap-4 border-0 p-0",
          "[&>[data-slot=field-legend]+[data-slot=field-description]]:-mt-2"
        ),
        className
      )}
      {...props}
    />
  )
}

type FieldLegendProps = React.ComponentProps<typeof FieldLegendPrimitive>

function FieldLegend({ className, ...props }: FieldLegendProps) {
  return (
    <FieldLegendPrimitive
      className={withBase(
        "mb-2 p-0 text-base leading-6 font-medium text-foreground data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

type FieldGroupProps = React.ComponentProps<typeof FieldGroupPrimitive>

function FieldGroup({ className, ...props }: FieldGroupProps) {
  return (
    <FieldGroupPrimitive
      className={withBase("flex w-full flex-col gap-5", className)}
      {...props}
    />
  )
}

export {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  useFieldControl,
}
export type {
  FieldProps,
  FieldLabelProps,
  FieldDescriptionProps,
  FieldErrorProps,
  FieldSetProps,
  FieldLegendProps,
  FieldGroupProps,
}
