import { Field, FieldDescription, FieldLabel } from "@/registry/tedcraft/field/field"
import { Input } from "@/registry/tedcraft/input/input"

export default function InputField() {
  return (
    <Field name="username" className="max-w-xs">
      <FieldLabel>Username</FieldLabel>
      <Input autoComplete="username" placeholder="teddy" />
      <FieldDescription>This is your public name.</FieldDescription>
    </Field>
  )
}
