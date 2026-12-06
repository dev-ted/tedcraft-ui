import { Field, FieldLabel } from "@/registry/tedcraft/field/field"
import { Switch } from "@/registry/tedcraft/switch/switch"

export default function SwitchDisabled() {
  return (
    <div className="flex flex-col gap-3">
      <Field orientation="horizontal" disabled className="w-auto">
        <Switch />
        <FieldLabel>Beta features</FieldLabel>
      </Field>
      <Field orientation="horizontal" disabled className="w-auto">
        <Switch defaultChecked />
        <FieldLabel>Automatic updates</FieldLabel>
      </Field>
    </div>
  )
}
