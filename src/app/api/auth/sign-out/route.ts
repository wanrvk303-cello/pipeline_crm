import { createServerClient } from "@insforge/sdk";
import { NextResponse } from "next/server";

export async function POST() {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_INSFORGE_URL!,
    process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return [];
        },
        setAll() {},
      },
    }
  );

  await supabase.auth.signOut();

  const response = NextResponse.json({ success: true });

  response.cookies.delete("sb-access-token");
  response.cookies.delete("sb-refresh-token");

  return response;
}
