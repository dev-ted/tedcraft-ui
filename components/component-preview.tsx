import { readFile } from "node:fs/promises"
import path from "node:path"
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock"
import { Tab, Tabs } from "fumadocs-ui/components/tabs"

import { examples } from "@/registry/examples"

/** Renders a live example from registry/examples next to its source code. */
export async function ComponentPreview({ name }: { name: string }) {
  const Example = examples[name]
  if (!Example) throw new Error(`No example named "${name}" in registry/examples`)

  const code = await readFile(path.join(process.cwd(), "registry/examples", `${name}.tsx`), "utf8")

  return (
    <Tabs items={["Preview", "Code"]} className="not-prose">
      <Tab value="Preview" className="p-0">
        <div className="flex min-h-48 items-center justify-center bg-background p-8 text-foreground">
          <Example />
        </div>
      </Tab>
      <Tab value="Code" className="p-0">
        <DynamicCodeBlock lang="tsx" code={toInstalledImports(code)} />
      </Tab>
    </Tabs>
  )
}

/** Shows imports the way they look after `shadcn add`: @/registry/tedcraft/button/button becomes @/components/ui/button. */
function toInstalledImports(code: string) {
  return code.replace(/@\/registry\/tedcraft\/([\w-]+)\/\1"/g, '@/components/ui/$1"')
}
