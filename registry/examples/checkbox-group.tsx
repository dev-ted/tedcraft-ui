import { Checkbox, CheckboxGroup } from "@/registry/tedcraft/checkbox/checkbox"
import { FieldLegend, FieldSet } from "@/registry/tedcraft/field/field"
import { Label } from "@/registry/tedcraft/label/label"

const topics = [
  { value: "components", label: "New components" },
  { value: "themes", label: "Themes" },
  { value: "releases", label: "Release notes" },
]

export default function CheckboxGroupDemo() {
  return (
    <FieldSet>
      <FieldLegend>Email me about</FieldLegend>
      <CheckboxGroup name="topics" defaultValue={["components"]}>
        <Label>
          <Checkbox parent />
          All topics
        </Label>
        <div className="flex flex-col gap-3 ps-6">
          {topics.map((topic) => (
            <Label key={topic.value}>
              <Checkbox value={topic.value} />
              {topic.label}
            </Label>
          ))}
        </div>
      </CheckboxGroup>
    </FieldSet>
  )
}
