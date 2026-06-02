import { ReactNode } from "react"

import { AuthProvider } from "./AuthProvider"
import { ConvexClientProvider } from "./ConvexClientProvider"

/** Single place to compose app-wide providers. Mounted in app/layout.tsx. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ConvexClientProvider>{children}</ConvexClientProvider>
    </AuthProvider>
  )
}
