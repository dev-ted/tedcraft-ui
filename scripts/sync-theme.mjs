// Copies the theme in registry/themes/interflect.css into the registry:theme item in registry.json,
// so the CSS file stays the single source of truth. Runs before `shadcn build`.
import { readFile, writeFile } from "node:fs/promises"
import postcss from "postcss"

const THEMES = [{ item: "theme-interflect", file: "registry/themes/interflect.css" }]

// cssVars keys drop the leading "--"; plain CSS rules keep their property names.
const decls = (rule, { vars = true } = {}) =>
  Object.fromEntries(
    rule.nodes
      .filter((n) => n.type === "decl")
      .map((d) => [vars ? d.prop.replace(/^--/, "") : d.prop, d.value])
  )

const registry = JSON.parse(await readFile("registry.json", "utf8"))

for (const { item, file } of THEMES) {
  const root = postcss.parse(await readFile(file, "utf8"))
  const cssVars = { theme: {}, light: {}, dark: {} }
  const css = {}

  root.each((node) => {
    if (node.type === "atrule" && node.name === "import") {
      // Skipped on purpose: shadcn writes css imports after `@import "tailwindcss"`, where a remote
      // @import is invalid and gets dropped. The docs tell users how to load the fonts instead.
      return
    } else if (node.type === "rule" && node.selector === ":root") {
      Object.assign(cssVars.light, decls(node))
    } else if (node.type === "rule" && node.selector === ".dark") {
      Object.assign(cssVars.dark, decls(node))
    } else if (node.type === "atrule" && node.name === "theme") {
      Object.assign(cssVars.theme, decls(node))
    } else if (node.type === "atrule" && node.name === "media") {
      const block = {}
      node.each((r) => {
        if (r.type === "rule") block[r.selector] = decls(r, { vars: false })
      })
      css[`@media ${node.params}`] = block
    } else if (node.type === "rule") {
      css["@layer base"] ??= {}
      css["@layer base"][node.selector] = decls(node, { vars: false })
    }
  })

  const entry = registry.items.find((i) => i.name === item)
  if (!entry) throw new Error(`registry.json has no item named ${item}`)
  entry.cssVars = cssVars
  entry.css = css
}

await writeFile("registry.json", JSON.stringify(registry, null, 2) + "\n")
console.log("Synced theme items into registry.json")
