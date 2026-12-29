"use client";

import { useState, useTransition } from "react";
import { forgotPasswordAction } from "@/features/auth/actions";
import { alertClass, Button, fieldClass, labelClass, noticeClass } from "@/components/ui/Button";

export function ForgotPasswordForm() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    setError(null);
    setSuccess(null);
    startTransition(async () => {
      const res = await forgotPasswordAction(formData);
      if (res?.error) setError(res.error);
      if (res?.success) setSuccess(res.success);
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

      {error && <p className={alertClass}>{error}</p>}
      {success && <p className={noticeClass}>{success}</p>}

      <Button type="submit" disabled={isPending} className="h-11 w-full">
        {isPending ? "Sending link..." : "Send reset link"}
      </Button>
    </form>
  );
}
