"use client";

import { AuthForm } from "@/components/auth/auth-form";

export default function ForgotPasswordPage() {
  const handleForgotPassword = async (data: Record<string, string>) => {
    // Auth.js with credentials provider doesn't have built-in password reset.
    // For now, show a message that this feature requires email service setup.
    return { error: "Password reset requires email service configuration. Contact your administrator." };
  };

  return <AuthForm type="forgot-password" onSubmit={handleForgotPassword} />;
}
