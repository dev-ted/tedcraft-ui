import { Field, FieldDescription, FieldLabel } from "@/registry/tedcraft/field/field"
import { Textarea } from "@/registry/tedcraft/textarea/textarea"

export default function TextareaDemo() {
  return (
    <Field name="feedback" className="max-w-sm">
      <FieldLabel>Feedback</FieldLabel>
      <Textarea placeholder="What would make this component better?" />
      <FieldDescription>We read every note.</FieldDescription>
    </Field>
  )
}
