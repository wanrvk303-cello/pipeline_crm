"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const handleReset = async () => {
    if (!token) {
      return { error: "Invalid or expired reset token" };
    }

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
