import Link from "next/link";
import { UserMenu } from "./UserMenu";

export function Navbar({ username }: { username: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-bold tracking-tight text-neutral-900">
            EPL Predictor
          </Link>
          <nav className="flex items-center gap-4 text-sm text-neutral-600">
            <Link href="/" className="hover:text-neutral-900">
              Fixtures
            </Link>
            <Link href="/leaderboard" className="hover:text-neutral-900">
              Leaderboard
            </Link>
          </nav>
        </div>
        <UserMenu username={username} />
      </div>
    </header>
  );
}