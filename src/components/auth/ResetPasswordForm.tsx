"use client";

import { useState, useTransition } from "react";
import { resetPasswordAction } from "@/features/auth/actions";
import { alertClass, Button, fieldClass, labelClass } from "@/components/ui/Button";

export function ResetPasswordForm() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    setError(null);
    const password = String(formData.get("password") ?? "");
    const confirm = String(formData.get("confirmPassword") ?? "");

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    startTransition(async () => {
      const res = await resetPasswordAction(formData);
      if (res?.error) setError(res.error);
    });
  }

  return (
    <form action={onSubmit} className="space-y-4">
      <div>
        <label className={labelClass}>New password</label>
        <input name="password" type="password" required minLength={6} className={fieldClass} />
      </div>

      <div>
        <label className={labelClass}>Confirm password</label>
        <input
          name="confirmPassword"
          type="password"
          required
          minLength={6}
          className={fieldClass}
        />
      </div>

      {error && <p className={alertClass}>{error}</p>}

      <Button type="submit" disabled={isPending} className="h-11 w-full">
        {isPending ? "Updating..." : "Update password"}
      </Button>
    </form>
  );
}
