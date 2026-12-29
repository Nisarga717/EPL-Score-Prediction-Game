import Link from "next/link";
import { UserMenu } from "./UserMenu";

export function Navbar({ username }: { username: string }) {
  return (
    <header className="sticky top-0 z-30 bg-ink text-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-sm font-semibold tracking-tight text-white">
            EPL Predictor
          </Link>
          <nav className="flex items-center gap-5 text-sm text-white/70">
            <Link href="/dashboard" className="hover:text-white">
              Dashboard
            </Link>
            <Link href="/" className="hover:text-white">
              Fixtures
            </Link>
            <Link href="/leaderboard" className="hover:text-white">
              Leaderboard
            </Link>
          </nav>
        </div>
        <UserMenu username={username} />
      </div>
    </header>
  );
}
