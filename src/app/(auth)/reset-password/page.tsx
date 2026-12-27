import { AuthFormShell } from "@/components/auth/AuthFormShell";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <AuthFormShell
      title="Choose a new password"
      subtitle="Enter your new password below."
      footerText="Done?"
      footerLinkLabel="Go to login"
      footerHref="/login"
    >
      <ResetPasswordForm />
    </AuthFormShell>
  );
}