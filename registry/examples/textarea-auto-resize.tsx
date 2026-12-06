import { Field, FieldLabel } from "@/registry/tedcraft/field/field"
import { Textarea } from "@/registry/tedcraft/textarea/textarea"

export default function TextareaAutoResize() {
  return (
    <Field name="notes" className="max-w-sm">
      <FieldLabel>Delivery notes</FieldLabel>
      <Textarea autoResize className="max-h-48 resize-none" placeholder="Gate code, where to leave it…" />
    </Field>
  )
}
