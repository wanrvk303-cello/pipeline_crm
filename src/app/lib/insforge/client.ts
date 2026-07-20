import { createBrowserClient as createInsForgeBrowserClient } from "@insforge/sdk";

export function createBrowserClient() {
  return createInsForgeBrowserClient(
    process.env.NEXT_PUBLIC_INSFORGE_URL!,
    process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!
  );
}
