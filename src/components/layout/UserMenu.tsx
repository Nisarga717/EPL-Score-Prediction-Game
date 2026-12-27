"use client";

import { useTransition } from "react";
import { signOutAction } from "@/features/auth/actions";

export function UserMenu({ username }: { username: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-neutral-700">@{username}</span>
      <button
        type="button"
        disabled={isPending}
        onClick={() => startTransition(() => void signOutAction())}
        className="rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 disabled:opacity-50"
      >
        {isPending ? "Signing out..." : "Sign out"}
      </button>
    </div>
  );
}