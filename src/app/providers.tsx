"use client";

import { SessionProvider } from "next-auth/react";
import { AuthProvider, useAuth } from "./auth-provider";

export { useAuth };

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AuthProvider>{children}</AuthProvider>
    </SessionProvider>
  );
}
