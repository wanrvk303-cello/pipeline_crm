"use client";

import { useAuth } from "@/app/providers";
import { LogOut, User } from "lucide-react";

export function UserMenu() {
  const { user, signOut } = useAuth();

  if (!user) return null;

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-medium text-white">
          {user.full_name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase() || user.email[0].toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-medium">{user.full_name || user.email}</p>
          <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800 capitalize">
            {user.role}
          </span>
        </div>
      </div>
      <button
        onClick={() => signOut()}
        className="p-2 text-gray-500 hover:text-gray-700"
        title="Sign out"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}
