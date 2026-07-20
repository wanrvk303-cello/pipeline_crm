"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createBrowserClient } from "@/app/lib/insforge/client";
import { AuthForm } from "@/components/auth/auth-form";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [ready, setReady] = useState(false);
  const supabase = createBrowserClient();

  useEffect(() => {
    const code = searchParams.get("code");
    if (code) {
      supabase.auth.exchangeCodeForSession(code).then(() => {
        setReady(true);
      });
    } else {
      setReady(true);
    }
  }, [searchParams]);

  const handleReset = async (data: Record<string, string>) => {
    const { error } = await supabase.auth.updateUser({
      password: data.password,
    });
    if (error) return { error: error.message };
    router.push("/dashboard");
    return {};
  };

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return <AuthForm type="reset-password" onSubmit={handleReset} />;
}
