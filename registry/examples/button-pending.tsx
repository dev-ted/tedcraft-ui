"use client"

import { ArrowDownToLineIcon, LoaderCircleIcon } from "lucide-react"

import { Button } from "@/registry/tedcraft/button/button"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export default function ButtonPending() {
  return (
    <Button onClick={() => wait(1500)} pendingAnnouncement="Saving">
      <ArrowDownToLineIcon data-show="idle" aria-hidden="true" />
      <LoaderCircleIcon
        data-show="pending"
        className="animate-spin motion-reduce:animate-none"
        aria-hidden="true"
      />
      Save changes
    </Button>
  )
}
