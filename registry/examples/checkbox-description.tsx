import { Checkbox } from "@/registry/tedcraft/checkbox/checkbox"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/registry/tedcraft/field/field"

export default function CheckboxDescription() {
  return (
    <Field orientation="horizontal" className="max-w-sm">
      <Checkbox name="digest" defaultChecked />
      <FieldContent>
        <FieldLabel>Weekly digest</FieldLabel>
        <FieldDescription>A short summary of new components every Monday.</FieldDescription>
      </FieldContent>
    </Field>
  )
}
