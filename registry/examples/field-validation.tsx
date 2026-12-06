"use client"

import * as React from "react"

import { Button } from "@/registry/tedcraft/button/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/tedcraft/field/field"
import { Input } from "@/registry/tedcraft/input/input"

export default function FieldValidation() {
  const [message, setMessage] = React.useState("")

  return (
    <form
      className="flex w-full max-w-xs flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault()
        const email = new FormData(event.currentTarget).get("email")
        setMessage(`Subscribed ${email}`)
      }}
    >
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" required placeholder="you@example.com" autoComplete="email" />
        <FieldDescription>We send one email a month.</FieldDescription>
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">Enter an email address like you@example.com.</FieldError>
      </Field>
      <Button type="submit" className="self-start">
        Subscribe
      </Button>
      <p role="status" className="text-sm text-muted-foreground empty:hidden">
        {message}
      </p>
    </form>
  )
}
