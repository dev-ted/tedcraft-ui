import { Checkbox } from "@/registry/tedcraft/checkbox/checkbox"
import { Field, FieldLabel } from "@/registry/tedcraft/field/field"

export default function CheckboxDisabled() {
  return (
    <div className="flex flex-col gap-3">
      <Field orientation="horizontal" disabled className="w-auto">
        <Checkbox />
        <FieldLabel>Sync across devices</FieldLabel>
      </Field>
      <Field orientation="horizontal" disabled className="w-auto">
        <Checkbox defaultChecked />
        <FieldLabel>Keep me signed in</FieldLabel>
      </Field>
    </div>
  )
}
