# Thrive AI Labs

Public-facing showcase for AI experiments coming out of Thrive TRM. Modeled after Google Labs.

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS v4**
- **MDX** for experiment content
- **Roboto** + **JetBrains Mono** (Google Fonts via `next/font`)
- **Framer Motion** + **Lucide Icons**

## Local development

```bash
npm install
npm run dev
```

App runs on http://localhost:3000.

## Editing content

### Manifesto + pillars
[src/content/manifesto.ts](src/content/manifesto.ts) — headline, intro copy, the three "why we built this" pillars.

### Experiments
Two steps per experiment:

1. **Add an entry to [src/lib/experiments.ts](src/lib/experiments.ts)** with the frontmatter-like metadata (id, status, tags, accent color).
2. **Create a matching MDX file** at [src/content/experiments/{slug}.mdx](src/content/experiments/) with the long-form description.

That's it — no build step, no CMS. The slug must match between the registry and the filename.

### Statuses
- `exploring` — early concept, no UI yet
- `in-beta` — running with design partners
- `coming-soon` — announced, not yet started

### Accent colors
`cobalt` · `violet` · `cyan` — drives the card hover glow.

## Reactions

Emoji reactions on each experiment are **stored in `localStorage`** for the MVP. Per-device only.

To upgrade to shared persistence (recommended before public launch), swap the implementations in [src/lib/reactions.ts](src/lib/reactions.ts). The component contract (`{ counts, mine }`) stays the same. Suggested backend: **Upstash Redis** behind a Next.js route handler.

## Deployment (for DevOps)

This is a standard Next.js app. Two recommended paths:

1. **Vercel** (fastest) — connect the repo, set the production domain to `labs.thrivetrm.com`.
2. **Self-hosted via existing Thrive infra** — `npm run build` produces a standalone Node.js server. Run `npm start` on port 3000 behind whatever proxy/CDN is already in place. No env vars required for MVP.

## Brand notes

- Color palette and typography pulled from the Thrive 2024 Brand Guidelines.
- Labs distinctness: darker background (`#1A1A33`), animated cube pattern, JetBrains Mono accents, "LABS" lockup beside the Thrive wordmark.
- The logo at [src/components/ThriveLogo.tsx](src/components/ThriveLogo.tsx) is a stylized recreation — swap with the official SVG when you have it.
