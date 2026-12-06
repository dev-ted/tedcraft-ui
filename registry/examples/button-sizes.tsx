import { PlusIcon } from "lucide-react"

import { Button } from "@/registry/tedcraft/button/button"

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" size="sm">
        Small
      </Button>
      <Button variant="secondary">Default</Button>
      <Button variant="secondary" size="lg">
        Large
      </Button>
      <Button variant="outline" size="icon" aria-label="Add item">
        <PlusIcon aria-hidden="true" />
      </Button>
    </div>
  )
}
