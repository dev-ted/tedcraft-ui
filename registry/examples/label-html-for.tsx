import { Label } from "@/registry/tedcraft/label/label"
import { Switch } from "@/registry/tedcraft/switch/switch"

export default function LabelHtmlFor() {
  return (
    <div className="flex items-center gap-3">
      <Switch id="product-updates" />
      <Label htmlFor="product-updates">Email me product updates</Label>
    </div>
  )
}
