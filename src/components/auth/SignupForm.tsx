"use client";

import { useState, useTransition } from "react";
import { signUpAction } from "@/features/auth/actions";

export function SignupForm() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const res = await signUpAction(formData);
      if (res?.error) setError(res.error);
    });
  }

  return (
    <form action={onSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-neutral-700">Username</label>
        <input
          name="username"
          type="text"
          required
          minLength={3}
          maxLength={24}
          className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          placeholder="kop_predictor"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-neutral-700">Email</label>
        <input
          name="email"
          type="email"
          required
          className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-neutral-700">Password</label>
        <input
          name="password"
          type="password"
          required
          minLength={6}
          className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        />
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-neutral-900 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
      >
        {isPending ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}