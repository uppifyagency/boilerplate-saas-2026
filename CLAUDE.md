# Boilerplate SaaS 2026 — agent guide

This repo is a **duplicable SaaS starter**: copy it, rename it, and you're shipping.
It pairs a production Next.js base with an **agentic AI toolchain** that is vendored
locally in `.claude/skills/` — nothing depends on ad‑hoc installs in your global
`~/.claude`.

Author: **Vlad Vrinceanu** <email.vlad.vrinceanu@gmail.com>. License: MIT.
Built on [Blazity/next-enterprise](https://github.com/Blazity/next-enterprise).

## The stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 15 (App Router, RSC), React 19, strict TypeScript |
| Styling | Tailwind CSS v4, Radix UI, CVA |
| Database / backend | **Convex** (realtime, type‑safe) — `convex/` |
| Auth | **Clerk** _or_ **Supabase**, selected at runtime via `NEXT_PUBLIC_AUTH_PROVIDER` |
| Quality | ESLint, Prettier, Vitest, Playwright, Storybook, T3 Env, Husky/Commitlint |

## The AI toolchain — four layers, clear responsibilities

### Backend & architecture → nWave (global)
- `nwave` is installed **globally** in `~/.claude` (pipx, package `nwave-ai`).
- Wave commands & specialized agents: `/nw-discuss`, `/nw-design`, `/nw-distill`,
  `/nw-develop`, `/nw-deliver`, `/nw-new`, …
- Use for: domain/DDD, architecture, system design, outside‑in TDD, data engineering,
  DevOps, refactoring. **nWave does not cover frontend** — use the skills below.

### Frontend & design → local skills (`.claude/skills/`)
| Skill | Source | Purpose |
|-------|--------|---------|
| `ui-ux-pro-max` (+ `design`, `design-system`, `brand`, `ui-styling`, `banner-design`, `slides`) | nextlevelbuilder/ui-ux-pro-max-skill | Design intelligence: styles, palettes, font pairings, UX guidelines, charts. |
| `impeccable` | pbakaus/impeccable | Design language: polish, audit, critique, distill, animate. |

### Science & life sciences → DeepMind science‑skills (`.claude/skills/`)
37 skills from google-deepmind/science-skills — genomics, structural biology,
chemistry/pharma, literature, pathways. Many need `uv` + Python; some need API keys.

### Compute, math, stats & ML → K‑Dense scientific‑agent‑skills (`.claude/skills/`)
138 skills from K-Dense-AI/scientific-agent-skills — symbolic math, statistics,
ML/DL, data/perf, cheminformatics, visualization, physics/quantum.

## Project rules
1. **No global installs.** Vendor every tool in `.claude/skills/`. Don't touch `~/.claude`.
2. **Division of labour:** architecture/backend → nWave; UI/UX/frontend → frontend skills;
   bioinformatics → science‑skills; compute/math/stat/ML/chemistry → scientific‑agent‑skills.
3. **Update vendored skills** with `./update-skills.sh` (re‑clones upstream).
4. **Responsible use of science skills.** Generative chemistry / docking tools are for
   characterising and understanding *known* molecules and published evidence — never for
   autonomously designing novel substances for human consumption.

## Working in this codebase
- **Env:** every integration var is optional (see `env.mjs` / `.env.example`). The app
  builds and runs with zero secrets; providers no‑op until configured.
- **Auth:** `NEXT_PUBLIC_AUTH_PROVIDER` = `clerk` | `supabase` | `none`. Providers are in
  `components/providers/`; Supabase helpers in `lib/supabase/`; the switch also drives
  `middleware.ts`.
- **Convex:** run `npx convex dev` once to provision `NEXT_PUBLIC_CONVEX_URL` and generate
  `convex/_generated` (git‑ignored). `convex/` is excluded from the Next typecheck.
- **Verify before shipping:** `pnpm build` and `pnpm test`.
