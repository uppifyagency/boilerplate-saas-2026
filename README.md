<div align="center">

![Boilerplate SaaS 2026 — Next.js + Convex + Clerk/Supabase + an agentic AI toolchain](.github/assets/banner.png)

# Boilerplate SaaS 2026

### Ship a production SaaS in a weekend — Next.js + Convex + Clerk/Supabase, with an agentic AI crew built in.

A batteries-included **Next.js SaaS boilerplate** for 2026: the rock-solid [Blazity **next-enterprise**](https://github.com/Blazity/next-enterprise) base, wired to a **Convex** realtime database and your choice of **Clerk or Supabase** auth — plus a four-layer **agentic AI toolchain** (architecture, frontend, science, compute) vendored and ready to use.

[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](./LICENSE)
[![Next.js 15](https://img.shields.io/badge/Next.js-15-000000?logo=next.js)](https://nextjs.org)
[![Convex](https://img.shields.io/badge/Convex-DB-ee342f)](https://convex.dev)
[![Auth: Clerk · Supabase](https://img.shields.io/badge/Auth-Clerk%20%C2%B7%20Supabase-6c47ff)](#-auth--clerk-or-supabase-your-choice)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-c084fc.svg)](#-contributing)

[**Quick start**](#-quick-start) · [**Stack**](#-tech-stack) · [**AI toolchain**](#-the-ai-toolchain) · [**Auth**](#-auth--clerk-or-supabase-your-choice) · [**Deploy**](#-deploy)

</div>

---

## ✨ Why this boilerplate

Most starters give you a framework and stop. **Boilerplate SaaS 2026** gives you the framework **and the team**: an enterprise Next.js foundation _plus_ a vendored set of AI "skills" so an agent can design your UI, architect your backend, and run scientific/ML work — without leaving the repo.

- ⚡ **Enterprise base, day one** — Next.js 15 App Router, strict TypeScript, Tailwind v4, Radix UI, ESLint/Prettier, Vitest, Playwright, Storybook, T3 Env, Husky + Commitlint, CI workflows.
- 🗄️ **Convex database** — realtime, fully type-safe, EU-hostable. Schema + sample functions + provider included.
- 🔐 **Auth your way** — Clerk **or** Supabase, switched at runtime with a single env var. Both pre-wired (providers + middleware + helpers).
- 🤖 **Agentic AI toolchain** — 4 layers, 180+ vendored skills, mapped in [`CLAUDE.md`](./CLAUDE.md).
- 🔋 **Boots with zero secrets** — every integration is optional; the app builds and runs before you add a single key.
- 📦 **Copy-and-go** — duplicate the folder, rename, ship.

## 🧱 Tech stack

| Layer | Technology |
|------|------------|
| **Framework** | Next.js 15 · React 19 · App Router / RSC · strict TypeScript |
| **Styling / UI** | Tailwind CSS v4 · Radix UI · class-variance-authority |
| **Database / backend** | [Convex](https://convex.dev) — realtime & type-safe |
| **Auth** | [Clerk](https://clerk.com) or [Supabase](https://supabase.com) — runtime switch |
| **Testing** | Vitest + Testing Library · Playwright (e2e) · Storybook |
| **DX & quality** | ESLint · Prettier · T3 Env (Zod) · Husky · Commitlint · Semantic Release · bundle analyzer |
| **Base** | [Blazity/next-enterprise](https://github.com/Blazity/next-enterprise) (MIT) |

## 🤖 The AI toolchain

Four layers with clean responsibilities. Full map in **[`CLAUDE.md`](./CLAUDE.md)**.

| Layer | Tooling | What it does |
|-------|---------|--------------|
| **Architecture & backend** | **nWave** (global, `nwave-ai`) | DDD, system design, outside-in TDD, data engineering, DevOps, refactoring — via wave commands & 30+ agents. |
| **Frontend & design** | **ui-ux-pro-max** + **Impeccable** | Design intelligence (styles, palettes, font pairings, UX rules, charts) and a deterministic design-quality / polish engine. |
| **Science & life sciences** | **DeepMind science-skills** (37) | Genomics, structural biology, chemistry/pharma, literature, pathways. |
| **Compute · math · stats · ML** | **K-Dense scientific-agent-skills** (138) | Symbolic math, statistics, ML/DL, data/perf, cheminformatics, visualization, quantum. |

> The frontend/science/compute skills are **vendored in `.claude/skills/`** (clone-and-go). Refresh them anytime with [`./update-skills.sh`](./update-skills.sh). `nWave` is a global pipx install.

## 🚀 Quick start

```bash
# 1. Use this template (or clone it)
git clone https://github.com/uppifyagency/boilerplate-saas-2026.git my-saas
cd my-saas

# 2. Install (pnpm is the package manager)
corepack enable pnpm && pnpm install

# 3. Configure (all optional — the app boots without any of these)
cp .env.example .env.local

# 4. Provision the database (prints NEXT_PUBLIC_CONVEX_URL into .env.local)
npx convex dev

# 5. Run
pnpm dev            # Next.js → http://localhost:3000
pnpm dev:convex     # Convex (in a second terminal), or use `npx convex dev`
```

That's it — open <http://localhost:3000>.

## 🔐 Auth — Clerk or Supabase, your choice

Pick the backend at runtime with one env var; both are pre-wired (provider, middleware, helpers).

```bash
# .env.local
NEXT_PUBLIC_AUTH_PROVIDER=clerk        # "clerk" | "supabase" | "none"
```

<details>
<summary><b>Clerk</b></summary>

```bash
NEXT_PUBLIC_AUTH_PROVIDER=clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...
```
`<ClerkProvider>` mounts automatically (`components/providers/AuthProvider.tsx`) and `middleware.ts` runs `clerkMiddleware()`.
</details>

<details>
<summary><b>Supabase</b></summary>

```bash
NEXT_PUBLIC_AUTH_PROVIDER=supabase
NEXT_PUBLIC_SUPABASE_URL=https://xyz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=ey...
SUPABASE_SERVICE_ROLE_KEY=ey...        # server only
```
Use `lib/supabase/client.ts` (browser) and `lib/supabase/server.ts` (RSC / route handlers). `middleware.ts` refreshes the session cookie on every request.
</details>

Leave it as `none` to run without auth.

## 🗄️ Database (Convex)

- Schema: [`convex/schema.ts`](./convex/schema.ts) — edit the sample `tasks` table.
- Functions: [`convex/myFunctions.ts`](./convex/myFunctions.ts) — `query` / `mutation` examples.
- Client: [`components/providers/ConvexClientProvider.tsx`](./components/providers/ConvexClientProvider.tsx).
- `npx convex dev` generates `convex/_generated` (git-ignored) and your deployment URL.

## 🗂️ Project structure

```
.
├─ app/                      # Next.js App Router (layout, page, /api/health)
├─ components/
│  └─ providers/             # Convex + Auth (Clerk/Supabase) provider switch
├─ convex/                   # schema.ts, sample functions, isolated tsconfig
├─ lib/supabase/             # browser + server Supabase clients
├─ middleware.ts             # auth middleware (Clerk or Supabase, by env)
├─ env.mjs                   # type-safe env (T3 Env) — all integrations optional
├─ .claude/skills/           # 180+ vendored AI skills (ui-ux, Impeccable, DeepMind, K-Dense)
├─ CLAUDE.md                 # agent guide: the 4-layer AI toolchain map
└─ update-skills.sh          # refresh vendored skills from upstream
```

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Next.js dev server (Turbopack) |
| `pnpm dev:convex` | Convex dev (realtime DB) |
| `pnpm build` / `pnpm start` | Production build / serve |
| `pnpm test` · `pnpm e2e:headless` | Unit (Vitest) · e2e (Playwright) |
| `pnpm storybook` | Component workshop |
| `pnpm lint` · `pnpm prettier` | Lint · format check |
| `./update-skills.sh` | Re-vendor the AI skills from upstream |

## ☁️ Deploy

Optimized for **Vercel**. Push to GitHub, import the repo, set your env vars (Convex URL + the auth keys for your chosen provider), and deploy. Convex deploys with `npx convex deploy` (use `CONVEX_DEPLOY_KEY` in CI).

## 🙏 Credits & licenses

This project stands on the shoulders of excellent open source. Each vendored skill keeps its **own upstream license** — see the individual folders under `.claude/skills/`.

- [Blazity/next-enterprise](https://github.com/Blazity/next-enterprise) — base (MIT)
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable) — design language
- [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) — design intelligence
- [google-deepmind/science-skills](https://github.com/google-deepmind/science-skills) — Apache-2.0 / CC-BY-4.0
- [K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) — MIT
- [Convex](https://convex.dev) · [Clerk](https://clerk.com) · [Supabase](https://supabase.com)

## 🤝 Contributing

Issues and PRs welcome. Run `pnpm build` and `pnpm test` before opening a PR.

## 📄 License

[MIT](./LICENSE) © 2026 **Vlad Vrinceanu** — `email.vlad.vrinceanu@gmail.com`. Portions © Blazity (next-enterprise).

<div align="center"><sub>Boilerplate SaaS 2026 · Next.js · Convex · Clerk · Supabase · Tailwind · TypeScript · agentic AI · made for builders who ship.</sub></div>
