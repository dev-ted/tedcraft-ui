import { Button } from "@/registry/tedcraft/button/button"

export default function ButtonDisabled() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="secondary" disabled focusableWhenDisabled aria-describedby="publish-hint">
        Publish
      </Button>
      <p id="publish-hint" className="text-sm text-muted-foreground">
        Add a title to publish.
      </p>
    </div>
  )
}
