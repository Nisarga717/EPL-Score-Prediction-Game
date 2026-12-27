import { AuthFormShell } from "@/components/auth/AuthFormShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthFormShell
      title="Reset password"
      subtitle="We’ll email you a recovery link to set a new password."
      footerText="Remembered it?"
      footerLinkLabel="Back to login"
      footerHref="/login"
    >
      <ForgotPasswordForm />
    </AuthFormShell>
  );
}