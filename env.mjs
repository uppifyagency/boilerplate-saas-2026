import { createEnv } from "@t3-oss/env-nextjs"
import { z } from "zod"

/**
 * Type-safe environment (T3 Env). Every integration var is OPTIONAL so the app
 * builds and runs with zero secrets — providers degrade gracefully until you
 * fill `.env.local` (see `.env.example`). Flip `NEXT_PUBLIC_AUTH_PROVIDER` to
 * pick the auth backend at runtime.
 */
export const env = createEnv({
  server: {
    ANALYZE: z
      .enum(["true", "false"])
      .optional()
      .transform((value) => value === "true"),
    // Auth — server secrets (optional)
    CLERK_SECRET_KEY: z.string().optional(),
    SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
    // Convex — CI/deploy only (optional)
    CONVEX_DEPLOY_KEY: z.string().optional(),
  },
  client: {
    // Convex
    NEXT_PUBLIC_CONVEX_URL: z.string().url().optional(),
    // Auth selection + public keys
    NEXT_PUBLIC_AUTH_PROVIDER: z.enum(["clerk", "supabase", "none"]).default("none"),
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().optional(),
    NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  },
  runtimeEnv: {
    ANALYZE: process.env.ANALYZE,
    CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    CONVEX_DEPLOY_KEY: process.env.CONVEX_DEPLOY_KEY,
    NEXT_PUBLIC_CONVEX_URL: process.env.NEXT_PUBLIC_CONVEX_URL,
    NEXT_PUBLIC_AUTH_PROVIDER: process.env.NEXT_PUBLIC_AUTH_PROVIDER,
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
})
