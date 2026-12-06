import { FieldLegend, FieldSet } from "@/registry/tedcraft/field/field"
import { Label } from "@/registry/tedcraft/label/label"
import { Radio, RadioGroup } from "@/registry/tedcraft/radio-group/radio-group"

export default function RadioGroupDisabled() {
  return (
    <FieldSet>
      <FieldLegend>Region</FieldLegend>
      <RadioGroup name="region" defaultValue="af-south">
        <Label>
          <Radio value="af-south" />
          Cape Town
        </Label>
        <Label>
          <Radio value="eu-west" />
          Dublin
        </Label>
        <Label>
          <Radio value="ap-east" disabled />
          Hong Kong (full)
        </Label>
      </RadioGroup>
    </FieldSet>
  )
}
