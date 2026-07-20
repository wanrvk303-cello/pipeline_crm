"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers";
import { AuthForm } from "@/components/auth/auth-form";

export default function SignupPage() {
  const router = useRouter();
  const { signUp, signIn } = useAuth();

  const handleSignup = async (data: Record<string, string>) => {
    const result = await signUp(data.email, data.password, data.fullName);
    if (!result.error) {
      // Auto sign-in after registration
      await signIn(data.email, data.password);
      router.push("/dashboard");
    }
    return result;
  };

  return <AuthForm type="signup" onSubmit={handleSignup} />;
}
