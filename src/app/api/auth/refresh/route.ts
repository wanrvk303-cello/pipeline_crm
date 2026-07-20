import { createServerClient } from "@insforge/sdk";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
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

  const { data, error } = await supabase.auth.getSession();

  if (error || !data.session) {
    return NextResponse.json({ error: "No session" }, { status: 401 });
  }

  const { data: refreshData, error: refreshError } =
    await supabase.auth.refreshSession();

  if (refreshError) {
    return NextResponse.json({ error: refreshError.message }, { status: 400 });
  }

  const response = NextResponse.json({ session: refreshData.session });

  if (refreshData.session) {
    response.cookies.set(
      "sb-access-token",
      refreshData.session.access_token,
      {
        path: "/",
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        maxAge: 60 * 60,
      }
    );
    response.cookies.set(
      "sb-refresh-token",
      refreshData.session.refresh_token,
      {
        path: "/",
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
      }
    );
  }

  return response;
}
