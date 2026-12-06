import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/tedcraft/field/field"
import { Radio, RadioGroup } from "@/registry/tedcraft/radio-group/radio-group"

const plans = [
  { value: "monthly", label: "Monthly", description: "Pay each month. Cancel any time." },
  { value: "yearly", label: "Yearly", description: "Two months free, billed once a year." },
]

export default function RadioGroupDescription() {
  return (
    <FieldSet className="max-w-sm">
      <FieldLegend>Billing</FieldLegend>
      <RadioGroup name="billing" defaultValue="yearly" className="gap-4">
        {plans.map((plan) => (
          <Field key={plan.value} orientation="horizontal">
            <Radio value={plan.value} />
            <FieldContent>
              <FieldLabel>{plan.label}</FieldLabel>
              <FieldDescription>{plan.description}</FieldDescription>
            </FieldContent>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  )
}
