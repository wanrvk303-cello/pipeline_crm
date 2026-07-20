"use client";

import { createBrowserClient } from "@/app/lib/insforge/client";
import { AuthForm } from "@/components/auth/auth-form";

export default function ForgotPasswordPage() {
  const supabase = createBrowserClient();

  const handleForgotPassword = async (data: Record<string, string>) => {
    const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`,
    });
    if (error) return { error: error.message };
    return {};
  };

  return <AuthForm type="forgot-password" onSubmit={handleForgotPassword} />;
}
