"use client";

import { useTransition } from "react";
import { signOutAction } from "@/features/auth/actions";
import { Button } from "@/components/ui/Button";

export function UserMenu({ username }: { username: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-white/80">@{username}</span>
      <Button
        variant="secondary"
        disabled={isPending}
        onClick={() => startTransition(() => void signOutAction())}
        className="h-8 px-3 text-xs"
      >
        {isPending ? "Signing out..." : "Sign out"}
      </Button>
    </div>
  );
}
