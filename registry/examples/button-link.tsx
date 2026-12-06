import Link from "next/link"

import { Button } from "@/registry/tedcraft/button/button"

export default function ButtonLink() {
  return (
    <Button variant="outline" render={<Link href="/docs" />}>
      Read the docs
    </Button>
  )
}
