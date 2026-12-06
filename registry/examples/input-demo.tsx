import { Input } from "@/registry/tedcraft/input/input"

export default function InputDemo() {
  return (
    <Input
      type="email"
      aria-label="Email"
      placeholder="you@example.com"
      autoComplete="email"
      className="max-w-xs"
    />
  )
}
