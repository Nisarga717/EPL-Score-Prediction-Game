import Link from "next/link";
import { UserMenu } from "./UserMenu";

export function Navbar({ username }: { username: string }) {
  return (
    <header className="sticky top-0 z-30 bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-3 py-3 sm:px-4 md:h-14 md:flex-row md:items-center md:justify-between md:gap-8 md:py-0">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="shrink-0 text-sm font-semibold tracking-tight text-white">
            EPL Predictor
          </Link>
          <div className="md:hidden">
            <UserMenu username={username} />
          </div>
        </div>
        <nav className="grid grid-cols-3 gap-1 text-center text-xs text-white/70 sm:text-sm md:flex md:flex-1 md:justify-start md:gap-5">
          <Link
            href="/dashboard"
            className="rounded-md px-2 py-2 hover:bg-white/10 hover:text-white md:px-0 md:py-0 md:hover:bg-transparent"
          >
            Dashboard
          </Link>
          <Link
            href="/"
            className="rounded-md px-2 py-2 hover:bg-white/10 hover:text-white md:px-0 md:py-0 md:hover:bg-transparent"
          >
            Fixtures
          </Link>
          <Link
            href="/leaderboard"
            className="rounded-md px-2 py-2 hover:bg-white/10 hover:text-white md:px-0 md:py-0 md:hover:bg-transparent"
          >
            Leaderboard
          </Link>
        </nav>
        <div className="hidden md:block">
          <UserMenu username={username} />
        </div>
      </div>
    </header>
  );
}
