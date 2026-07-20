"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers";
import { AuthForm } from "@/components/auth/auth-form";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();

  const handleLogin = async (data: Record<string, string>) => {
    const result = await signIn(data.email, data.password);
    if (!result.error) {
      router.push("/dashboard");
    }
    return result;
  };

  return <AuthForm type="login" onSubmit={handleLogin} />;
}
