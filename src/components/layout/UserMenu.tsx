"use client";

import { useTransition } from "react";
import { signOutAction } from "@/features/auth/actions";
import { Button } from "@/components/ui/Button";

export function UserMenu({ username }: { username: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-3">
      <span className="max-w-20 truncate text-xs font-medium text-white/80 sm:max-w-32 sm:text-sm md:max-w-40">
        @{username}
      </span>
      <Button
        variant="secondary"
        disabled={isPending}
        onClick={() => startTransition(() => void signOutAction())}
        className="h-8 shrink-0 px-2.5 text-[11px] sm:px-3 sm:text-xs"
      >
        {isPending ? "Signing out..." : "Sign out"}
      </Button>
    </div>
  );
}
