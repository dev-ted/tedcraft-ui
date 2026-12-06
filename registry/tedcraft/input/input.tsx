"use client"

import * as React from "react"
import {
  Input as InputPrimitive,
  InputClear as InputClearPrimitive,
  InputGroup as InputGroupPrimitive,
} from "@ui-sdk/react/input"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/*
  Behaviour comes from UI SDK (@ui-sdk/react/input, beta). Pin the version:
  the API may change before GA.
  Styling only uses semantic tokens from the theme, so swapping the theme restyles it.
*/

type ClassName<State> = string | ((state: State) => string | undefined) | undefined

function withBase<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

/** Lets an Input drop its own box when it sits inside an InputGroup. */
const InputGroupContext = React.createContext(false)

const fieldBox = [
  "rounded-field border border-input bg-background text-foreground",
  "transition-[border-color,box-shadow] duration-(--duration-fast) ease-out",
]

const inputBase = cn(
  fieldBox,
  "h-10 w-full min-w-0 px-3 text-base md:text-sm",
  "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
  "outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring",
  "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:bg-muted",
  "file:mr-3 file:h-full file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground"
)

const groupedInputBase = cn(
  "h-full w-full min-w-0 flex-1 bg-transparent text-foreground outline-none",
  "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
  "data-disabled:cursor-not-allowed"
)

type InputProps = React.ComponentProps<typeof InputPrimitive>

function Input({ className, ...props }: InputProps) {
  const grouped = React.useContext(InputGroupContext)
  return (
    <InputPrimitive
      className={withBase(grouped ? groupedInputBase : inputBase, className)}
      {...props}
    />
  )
}

type InputGroupProps = React.ComponentProps<typeof InputGroupPrimitive>

function InputGroup({ className, children, ...props }: InputGroupProps) {
  return (
    <InputGroupContext.Provider value={true}>
      <InputGroupPrimitive
        className={withBase(
          cn(
            fieldBox,
            "flex h-10 w-full min-w-0 items-center gap-2 px-3 text-base md:text-sm",
            "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-1 has-[input:focus-visible]:ring-ring",
            "has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]:focus-visible]:ring-destructive",
            "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:bg-muted",
            "[&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg]:text-muted-foreground [&>svg:not([class*='size-'])]:size-4"
          ),
          className
        )}
        {...props}
      >
        {children}
      </InputGroupPrimitive>
    </InputGroupContext.Provider>
  )
}

/** Text or an icon before or after the input, such as "https://" or a unit. Pressing it focuses the input. */
function InputAddon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="input-addon"
      className={cn("shrink-0 text-muted-foreground select-none", className)}
      {...props}
    />
  )
}

type InputClearProps = React.ComponentProps<typeof InputClearPrimitive>

function InputClear({ className, children, ...props }: InputClearProps) {
  return (
    <InputClearPrimitive
      aria-label="Clear"
      className={withBase(
        cn(
          "-mr-1.5 inline-flex size-7 shrink-0 items-center justify-center rounded-button text-muted-foreground",
          "transition-[color,background-color] duration-(--duration-fast) ease-out",
          "hover:bg-accent hover:text-accent-foreground",
          "outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
        ),
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </InputClearPrimitive>
  )
}

export { Input, InputGroup, InputAddon, InputClear }
export type { InputProps, InputGroupProps, InputClearProps }
