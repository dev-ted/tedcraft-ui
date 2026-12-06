import { Progress, ProgressLabel } from "@/registry/tedcraft/progress/progress"

export default function ProgressIndeterminate() {
  return (
    <Progress value={null} className="max-w-sm">
      <ProgressLabel>Connecting to the registry</ProgressLabel>
    </Progress>
  )
}
