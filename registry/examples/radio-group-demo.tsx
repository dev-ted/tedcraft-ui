import { FieldLegend, FieldSet } from "@/registry/tedcraft/field/field"
import { Label } from "@/registry/tedcraft/label/label"
import { Radio, RadioGroup } from "@/registry/tedcraft/radio-group/radio-group"

export default function RadioGroupDemo() {
  return (
    <FieldSet>
      <FieldLegend>Density</FieldLegend>
      <RadioGroup name="density" defaultValue="comfortable">
        <Label>
          <Radio value="compact" />
          Compact
        </Label>
        <Label>
          <Radio value="comfortable" />
          Comfortable
        </Label>
        <Label>
          <Radio value="spacious" />
          Spacious
        </Label>
      </RadioGroup>
    </FieldSet>
  )
}
