"use client"

import { Progress, ProgressLabel, ProgressValue } from "@/registry/tedcraft/progress/progress"

export default function ProgressSteps() {
  return (
    <Progress
      value={2}
      min={0}
      max={6}
      getValueLabel={(value) => `Lesson ${value} of 6`}
      className="max-w-sm"
    >
      <ProgressLabel>Course progress</ProgressLabel>
      <ProgressValue>{(state) => `Lesson ${state.value} of 6`}</ProgressValue>
    </Progress>
  )
}
