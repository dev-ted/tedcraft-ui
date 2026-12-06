import { SearchIcon } from "lucide-react"

import { Field, FieldLabel } from "@/registry/tedcraft/field/field"
import { Input, InputAddon, InputClear, InputGroup } from "@/registry/tedcraft/input/input"

export default function InputGroupDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <InputGroup>
        <SearchIcon aria-hidden="true" />
        <Input type="search" aria-label="Search components" placeholder="Search components" />
        <InputClear aria-label="Clear search" />
      </InputGroup>
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <InputGroup>
          <InputAddon>https://</InputAddon>
          <Input placeholder="example.com" defaultValue="frontendted.co.za" />
          <InputClear aria-label="Clear website" />
        </InputGroup>
      </Field>
    </div>
  )
}
