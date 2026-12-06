"use client"

import * as React from "react"

import { Field, FieldDescription, FieldLabel } from "@/registry/tedcraft/field/field"
import { Textarea } from "@/registry/tedcraft/textarea/textarea"

export default function TextareaCount() {
  const [bio, setBio] = React.useState("")

  return (
    <Field name="bio" className="max-w-sm">
      <FieldLabel>Bio</FieldLabel>
      <Textarea maxLength={160} value={bio} onValueChange={(value) => setBio(value)} />
      <FieldDescription>{bio.length} of 160 characters</FieldDescription>
    </Field>
  )
}
