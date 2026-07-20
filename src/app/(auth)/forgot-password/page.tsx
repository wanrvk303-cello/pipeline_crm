"use client";

import { AuthForm } from "@/components/auth/auth-form";

export default function ForgotPasswordPage() {
  const handleForgotPassword = async () => {
    // Auth.js with credentials provider doesn't have built-in password reset.
    return { error: "Password reset requires email service configuration. Contact your administrator." };
  };

  return <AuthForm type="forgot-password" onSubmit={handleForgotPassword} />;
}
