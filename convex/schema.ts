import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

// Sample schema — replace `tasks` with your domain model.
// `ownerId` holds the auth subject (Clerk user id or Supabase user id) so rows
// can be scoped per-user once you wire auth into your queries/mutations.
export default defineSchema({
  tasks: defineTable({
    text: v.string(),
    isCompleted: v.boolean(),
    ownerId: v.optional(v.string()),
  }).index("by_owner", ["ownerId"]),
})
