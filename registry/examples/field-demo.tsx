import { Field, FieldDescription, FieldLabel } from "@/registry/tedcraft/field/field"
import { Input } from "@/registry/tedcraft/input/input"

export default function FieldDemo() {
  return (
    <Field name="display-name" className="max-w-xs">
      <FieldLabel>Display name</FieldLabel>
      <Input autoComplete="nickname" placeholder="Teddy" />
      <FieldDescription>Shown on your profile and in comments.</FieldDescription>
    </Field>
  )
}
