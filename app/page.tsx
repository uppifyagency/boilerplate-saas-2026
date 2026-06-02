import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Boilerplate SaaS 2026 — Next.js + Convex + AI toolchain",
}

const STACK = [
  { k: "Base", v: "Blazity next-enterprise (Next.js 15, App Router, strict TS, Tailwind, ESLint/Prettier, Vitest, Playwright, Storybook)" },
  { k: "Database", v: "Convex — realtime, type-safe, EU-hostable" },
  { k: "Auth", v: "Clerk or Supabase, switchable via NEXT_PUBLIC_AUTH_PROVIDER" },
  { k: "Frontend AI", v: "ui-ux-pro-max + Impeccable design skills" },
  { k: "Architecture AI", v: "nWave — agentic backend/DDD/TDD waves" },
  { k: "Science AI", v: "DeepMind science-skills + K-Dense scientific-agent-skills" },
]

export default function Home() {
  return (
    <main className="min-h-dvh bg-[#0b0b0f] text-white">
      <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wide text-white/70">
          BOILERPLATE · SaaS · 2026
        </span>
        <h1 className="mt-6 bg-gradient-to-br from-white to-white/60 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-6xl">
          Ship a SaaS in a weekend.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/70">
          An enterprise Next.js base wired to Convex and your choice of Clerk or Supabase — plus an agentic AI
          toolchain for design, architecture and science, ready out of the box.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://github.com/uppifyagency/boilerplate-saas-2026"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
          >
            View on GitHub
          </a>
          <a
            href="https://github.com/uppifyagency/boilerplate-saas-2026#quick-start"
            className="rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/5"
          >
            Quick start
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-28">
        <ul className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          {STACK.map((row) => (
            <li key={row.k} className="grid gap-1 px-6 py-4 sm:grid-cols-[160px_1fr] sm:gap-4">
              <span className="text-sm font-semibold text-white">{row.k}</span>
              <span className="text-sm text-white/60">{row.v}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-xs text-white/40">
          Built by Vlad Vrinceanu · MIT · based on Blazity/next-enterprise
        </p>
      </section>
    </main>
  )
}
