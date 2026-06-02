import "styles/tailwind.css"
import { Metadata, Viewport } from "next"
import { Providers } from "components/providers/Providers"

export const metadata: Metadata = {
  metadataBase: new URL("https://boilerplate-saas-2026.vercel.app"),
  title: {
    default: "Boilerplate SaaS 2026 — Next.js + Convex + AI toolchain",
    template: "%s · Boilerplate SaaS 2026",
  },
  description:
    "Production-grade Next.js SaaS boilerplate: Blazity next-enterprise + Convex DB + Clerk/Supabase auth + an agentic AI toolchain (nWave, ui-ux-pro-max, Impeccable, DeepMind & K-Dense science skills).",
  applicationName: "Boilerplate SaaS 2026",
  authors: [{ name: "Vlad Vrinceanu", url: "mailto:email.vlad.vrinceanu@gmail.com" }],
  creator: "Vlad Vrinceanu",
  keywords: ["Next.js", "SaaS boilerplate", "Convex", "Clerk", "Supabase", "Tailwind CSS", "TypeScript", "AI agents", "2026"],
  openGraph: {
    type: "website",
    title: "Boilerplate SaaS 2026",
    description: "Ship a SaaS in a weekend — Next.js + Convex + Clerk/Supabase + an agentic AI toolchain.",
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#0b0b0f" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
