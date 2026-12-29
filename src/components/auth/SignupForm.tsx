"use client";

import { useState, useTransition } from "react";
import { signUpAction } from "@/features/auth/actions";
import { alertClass, Button, fieldClass, labelClass } from "@/components/ui/Button";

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
        <label className={labelClass}>Username</label>
        <input
          name="username"
          type="text"
          required
          minLength={3}
          maxLength={24}
          className={fieldClass}
          placeholder="kop_predictor"
        />
      </div>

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
        <label className={labelClass}>Password</label>
        <input name="password" type="password" required minLength={6} className={fieldClass} />
      </div>

      {error && <p className={alertClass}>{error}</p>}

      <Button type="submit" disabled={isPending} className="h-11 w-full">
        {isPending ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
