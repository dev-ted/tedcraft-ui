import { ArrowUpRightIcon } from "lucide-react"

import { badgeVariants } from "@/registry/tedcraft/badge/badge"

export default function BadgeLink() {
  return (
    <a href="#changelog" className={badgeVariants({ variant: "outline" })}>
      Changelog
      <ArrowUpRightIcon aria-hidden="true" />
    </a>
  )
}
