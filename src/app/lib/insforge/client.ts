import { createBrowserClient as createInsForgeBrowserClient } from "@insforge/sdk";
import { getEnv } from "@/lib/env";

export function createBrowserClient() {
  const env = getEnv();
  return createInsForgeBrowserClient(
    env.NEXT_PUBLIC_INSFORGE_URL!,
    env.NEXT_PUBLIC_INSFORGE_ANON_KEY!
  );
}
