import { Progress, ProgressLabel, ProgressValue } from "@/registry/tedcraft/progress/progress"

export default function ProgressDemo() {
  return (
    <Progress value={60} className="max-w-sm">
      <ProgressLabel>Exporting tokens</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
