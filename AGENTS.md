# TedCraft UI: notes for coding agents

TedCraft UI is a shadcn-style React component library. Components are copied into users' projects with the shadcn CLI.

## Stack
- Behaviour: UI SDK (`@ui-sdk/core`, `@ui-sdk/react`), pinned to `0.1.0-beta.24`. It is in beta, so keep exact versions and flag any beta API you use. Its docs ship inside the package: `node_modules/@ui-sdk/react/docs/` (components, styling) and `node_modules/@ui-sdk/core/skills/ui-sdk/`. Online: https://ui-sdk.dev/docs
- Styling: Tailwind CSS v4 + CSS variables with shadcn names.
- Docs: Fumadocs (MDX) in this Next.js app. Collections are defined with the Macro API in `lib/source.ts` (there is no `source.config.ts`).
- Registry: `registry.json` -> `pnpm registry:build` -> `public/r/*.json`.

## Layout
- `registry/tedcraft/<name>/<name>.tsx`: component source (what users install).
- `registry/themes/interflect.css`: the default theme, the single source of truth. `scripts/sync-theme.mjs` copies it into the `theme-interflect` item in `registry.json`. Edit the CSS, not the JSON.
- `registry/examples/*.tsx`: live examples, registered in `registry/examples/index.ts` and shown with `<ComponentPreview name="..." />`.
- `content/docs/`: Fumadocs pages. Components go in `content/docs/components/`.

## Rules
- Components use semantic tokens only (`bg-primary`, `text-muted-foreground`, `rounded-button`, `duration-(--duration-fast)`). Never hex values, font names or fixed radii.
- Keep shadcn variable names. TedCraft extras: `--brand` (teal fill, never text), `--brand-foreground` (text on a teal fill), `--brand-text` (teal text, for links), `--highlight` (coral, at most once per screen) and `--highlight-foreground` (text on coral), `--success`, `--warning`, radius, font and motion variables.
- UI motion 150-250ms, using the duration and easing tokens. Respect reduced motion.
- Every new component ships with: the component file, its `registry.json` entry (pin `@ui-sdk/*` versions), a docs page with a live preview, and an accessibility section (keyboard, focus, ARIA).

## Commands
- `pnpm dev`: docs site at http://localhost:3000
- `pnpm registry:build`: sync the theme and write `public/r/*.json`
- `pnpm build`: registry build + Next.js build
- `pnpm lint`, `pnpm types:check`

## Fumadocs references
- Writing pages: https://fumadocs.dev/docs/next/markdown.md
- Theme and colours: https://fumadocs.dev/docs/ui/theme.md
- Index of all pages: https://fumadocs.dev/llms.txt
