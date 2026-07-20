const env = {
  NEXT_PUBLIC_INSFORGE_URL: process.env.NEXT_PUBLIC_INSFORGE_URL,
  NEXT_PUBLIC_INSFORGE_ANON_KEY: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
};

export function getEnv() {
  if (!env.NEXT_PUBLIC_INSFORGE_URL) {
    throw new Error("NEXT_PUBLIC_INSFORGE_URL is required");
  }
  if (!env.NEXT_PUBLIC_INSFORGE_ANON_KEY) {
    throw new Error("NEXT_PUBLIC_INSFORGE_ANON_KEY is required");
  }
  return env;
}

export function getClientEnv() {
  return {
    NEXT_PUBLIC_INSFORGE_URL: env.NEXT_PUBLIC_INSFORGE_URL,
    NEXT_PUBLIC_INSFORGE_ANON_KEY: env.NEXT_PUBLIC_INSFORGE_ANON_KEY,
    NEXT_PUBLIC_APP_URL: env.NEXT_PUBLIC_APP_URL,
  };
}
