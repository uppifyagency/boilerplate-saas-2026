import { clerkMiddleware } from "@clerk/nextjs/server"
import type { CookieOptions } from "@supabase/ssr"
import { type NextFetchEvent, type NextRequest, NextResponse } from "next/server"

const provider = process.env.NEXT_PUBLIC_AUTH_PROVIDER ?? "none"

// Supabase session refresh (keeps the auth cookie fresh on every request).
async function updateSupabaseSession(req: NextRequest) {
  let res = NextResponse.next({ request: req })
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return res

  const { createServerClient } = await import("@supabase/ssr")
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (toSet: { name: string; value: string; options: CookieOptions }[]) => {
        toSet.forEach(({ name, value }) => req.cookies.set(name, value))
        res = NextResponse.next({ request: req })
        toSet.forEach(({ name, value, options }) => res.cookies.set(name, value, options))
      },
    },
  })
  await supabase.auth.getUser()
  return res
}

export default function middleware(req: NextRequest, event: NextFetchEvent) {
  if (provider === "clerk") return clerkMiddleware()(req, event)
  if (provider === "supabase") return updateSupabaseSession(req)
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
}
