"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const handleReset = async (data: Record<string, string>) => {
    if (!token) {
      return { error: "Invalid or expired reset token" };
    }

    // Auth.js with credentials provider doesn't have built-in password reset.
    // This would require a custom email service and token verification.
    return { error: "Password reset requires email service configuration. Contact your administrator." };
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Invalid or expired reset link</p>
          <button
            onClick={() => router.push("/login")}
            className="mt-4 text-blue-600 hover:underline"
          >
            Back to login
          </button>
        </div>
      </div>
    );
  }

  return <AuthForm type="reset-password" onSubmit={handleReset} />;
}
