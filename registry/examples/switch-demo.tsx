import { Field, FieldLabel } from "@/registry/tedcraft/field/field"
import { Switch } from "@/registry/tedcraft/switch/switch"

export default function SwitchDemo() {
  return (
    <Field orientation="horizontal" className="w-auto">
      <Switch name="reduce-motion" />
      <FieldLabel>Reduce motion</FieldLabel>
    </Field>
  )
}
