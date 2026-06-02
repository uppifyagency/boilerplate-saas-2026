"use client"

import { ReactNode, useState } from "react"
import { ConvexProvider, ConvexReactClient } from "convex/react"

const url = process.env.NEXT_PUBLIC_CONVEX_URL

/**
 * Wraps the app in the Convex realtime client. If `NEXT_PUBLIC_CONVEX_URL` isn't
 * set yet, it renders children untouched so the app still boots — run
 * `npx convex dev` to provision the URL.
 */
export function ConvexClientProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => (url ? new ConvexReactClient(url) : null))
  if (!client) return <>{children}</>
  return <ConvexProvider client={client}>{children}</ConvexProvider>
}
