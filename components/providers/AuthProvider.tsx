"use client"

import { ClerkProvider } from "@clerk/nextjs"
import { ReactNode } from "react"

const provider = process.env.NEXT_PUBLIC_AUTH_PROVIDER ?? "none"
const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY

/**
 * Runtime auth switch (`NEXT_PUBLIC_AUTH_PROVIDER`):
 *  - "clerk"    → mounts <ClerkProvider> (when a publishable key is present)
 *  - "supabase" → no client provider needed; use lib/supabase/{client,server}
 *                 + the session-refresh middleware
 *  - "none"     → app runs without auth
 * Keyless/unselected builds render children plain, so the app always boots.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  if (provider === "clerk" && clerkKey) {
    return <ClerkProvider publishableKey={clerkKey}>{children}</ClerkProvider>
  }
  return <>{children}</>
}
