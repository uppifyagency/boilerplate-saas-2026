import { v } from "convex/values"

import { mutation, query } from "./_generated/server"

// Sample functions. `./_generated/server` is created the first time you run
// `npx convex dev` (it's git-ignored). This file is excluded from the Next.js
// typecheck (see root tsconfig) and runs on Convex's own runtime.

export const listTasks = query({
  args: {},
  handler: async (ctx) => ctx.db.query("tasks").order("desc").take(100),
})

export const addTask = mutation({
  args: { text: v.string() },
  handler: async (ctx, { text }) => ctx.db.insert("tasks", { text, isCompleted: false }),
})

export const toggleTask = mutation({
  args: { id: v.id("tasks") },
  handler: async (ctx, { id }) => {
    const task = await ctx.db.get(id)
    if (task) await ctx.db.patch(id, { isCompleted: !task.isCompleted })
  },
})
