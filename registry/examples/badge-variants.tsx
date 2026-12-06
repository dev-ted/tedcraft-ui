import { Badge } from "@/registry/tedcraft/badge/badge"

export default function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="brand">Brand</Badge>
      <Badge variant="highlight">Pro</Badge>
      <Badge variant="success">Live</Badge>
      <Badge variant="warning">Degraded</Badge>
      <Badge variant="destructive">Failed</Badge>
    </div>
  )
}
