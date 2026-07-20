import { createServerClient as createInsForgeServerClient } from "@insforge/sdk";
import { cookies } from "next/headers";
import { getEnv } from "@/lib/env";

export async function createServerClient() {
  const env = getEnv();
  const cookieStore = await cookies();

  return createInsForgeServerClient(
    env.NEXT_PUBLIC_INSFORGE_URL!,
    env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Server Component — ignore
          }
        },
      },
    }
  );
}
