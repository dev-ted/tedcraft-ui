"use client"

import * as React from "react"
import { Switch as SwitchPrimitive, SwitchThumb } from "@ui-sdk/react/switch"

import { cn } from "@/lib/utils"

/*
  Behaviour comes from UI SDK (@ui-sdk/react/switch, beta). Pin the version:
  the API may change before GA.
  Styling only uses semantic tokens from the theme, so swapping the theme restyles it.
  The track is input when off and primary when on, so both states keep 3:1 against
  the page. A light teal track wouldn't.
*/

type ClassName<State> = string | ((state: State) => string | undefined) | undefined

function withBase<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

type SwitchProps = React.ComponentProps<typeof SwitchPrimitive>

function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive
      className={withBase(
        cn(
          "peer inline-flex h-6 w-10 shrink-0 items-center rounded-button border-2 border-transparent bg-input",
          "transition-[background-color,border-color,box-shadow] duration-(--duration-fast) ease-out",
          "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "data-checked:bg-primary",
          "aria-invalid:border-destructive",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50"
        ),
        className
      )}
      {...props}
    >
      <SwitchThumb
        className={cn(
          "pointer-events-none block size-5 rounded-button bg-background",
          "translate-x-0 transition-[translate] duration-(--duration-base) ease-out",
          "data-checked:translate-x-4 rtl:data-checked:-translate-x-4"
        )}
      />
    </SwitchPrimitive>
  )
}

export { Switch }
export type { SwitchProps }
