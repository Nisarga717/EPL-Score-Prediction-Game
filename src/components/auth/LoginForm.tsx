"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { signInAction } from "@/features/auth/actions";
import { alertClass, Button, fieldClass, labelClass } from "@/components/ui/Button";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const res = await signInAction(formData);
      if (res?.error) setError(res.error);
    });
  }

  return (
    <form action={onSubmit} className="space-y-4">
      <div>
        <label className={labelClass}>Email</label>
        <input
          name="email"
          type="email"
          required
          className={fieldClass}
          placeholder="you@example.com"
        />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label className="text-sm font-medium text-neutral-700">Password</label>
          <Link href="/forgot-password" className="text-xs font-medium text-neutral-600 underline-offset-2 hover:underline">
            Forgot password?
          </Link>
        </div>
        <input name="password" type="password" required className={fieldClass} />
      </div>

      {error && <p className={alertClass}>{error}</p>}

      <Button type="submit" disabled={isPending} className="h-11 w-full">
        {isPending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
