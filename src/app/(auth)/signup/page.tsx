import { AuthFormShell } from "@/components/auth/AuthFormShell";
import { SignupForm } from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <AuthFormShell
      title="Create account"
      subtitle="Join the EPL prediction table and track your points."
      footerText="Already have an account?"
      footerLinkLabel="Sign in"
      footerHref="/login"
    >
      <SignupForm />
    </AuthFormShell>
  );
}