"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/registry/tedcraft/card/card"
import { Progress, ProgressLabel, ProgressValue } from "@/registry/tedcraft/progress/progress"

export default function CardSimple() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h3>Design tokens 101</h3>
        </CardTitle>
        <CardDescription>Learn how semantic variables keep a theme swappable.</CardDescription>
      </CardHeader>
      <CardContent>
        <Progress value={2} max={6} getValueLabel={(value) => `Lesson ${value} of 6`}>
          <ProgressLabel>Course progress</ProgressLabel>
          <ProgressValue>{(state) => `Lesson ${state.value} of 6`}</ProgressValue>
        </Progress>
      </CardContent>
    </Card>
  )
}
