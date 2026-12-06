# TedCraft UI

Accessible React components you copy into your project and own. Behaviour from [UI SDK](https://ui-sdk.dev), styling with Tailwind CSS v4 and CSS variables, and Teddy's Interflect brand as the default theme. Any theme can replace it.

Docs and registry: https://ui.frontendted.co.za

## Install a component

```bash
npx shadcn@latest add https://ui.frontendted.co.za/r/theme-interflect.json
npx shadcn@latest add https://ui.frontendted.co.za/r/button.json
```

## Develop

```bash
pnpm install
pnpm dev             # docs at http://localhost:3000
pnpm registry:build  # writes public/r/*.json
pnpm build
```

See [AGENTS.md](./AGENTS.md) for the repo layout and the rules every component follows.

## Licences

UI SDK (`@ui-sdk/*`) is Apache-2.0 (LICENSE file in the published package) and in beta under Vercel's beta terms.
