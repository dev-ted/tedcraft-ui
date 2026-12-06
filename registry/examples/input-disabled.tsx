import { Field, FieldLabel } from "@/registry/tedcraft/field/field"
import { Input } from "@/registry/tedcraft/input/input"

export default function InputDisabled() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Field disabled>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" defaultValue="teddy@example.com" />
      </Field>
      <Field>
        <FieldLabel>Profile URL</FieldLabel>
        <Input readOnly value="ui.frontendted.co.za/teddy" />
      </Field>
    </div>
  )
}
