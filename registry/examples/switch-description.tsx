import { Field, FieldContent, FieldDescription, FieldLabel } from "@/registry/tedcraft/field/field"
import { Switch } from "@/registry/tedcraft/switch/switch"

export default function SwitchDescription() {
  return (
    <Field orientation="horizontal" className="max-w-sm justify-between gap-6">
      <FieldContent>
        <FieldLabel>Two-factor authentication</FieldLabel>
        <FieldDescription>Ask for a code each time you sign in.</FieldDescription>
      </FieldContent>
      <Switch name="mfa" defaultChecked />
    </Field>
  )
}
