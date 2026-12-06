import { Checkbox } from "@/registry/tedcraft/checkbox/checkbox"
import { Field, FieldLabel } from "@/registry/tedcraft/field/field"

export default function CheckboxDemo() {
  return (
    <Field orientation="horizontal" className="w-auto">
      <Checkbox name="terms" />
      <FieldLabel>Accept terms and conditions</FieldLabel>
    </Field>
  )
}
