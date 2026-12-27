import { AuthFormShell } from "@/components/auth/AuthFormShell";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthFormShell
      title="Welcome back"
      subtitle="Sign in to submit your Gameweek predictions."
      footerText="New to the league?"
      footerLinkLabel="Sign up"
      footerHref="/signup"
    >
      <LoginForm />
    </AuthFormShell>
  );
}