import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

export interface LeaderboardEntry {
  rank: number;
  user_id: string;
  username: string;
  predictions_made: number;
  exact_scores: number;
  total_points: number;
}

export function LeaderboardRow({
  entry,
  isCurrentUser,
}: {
  entry: LeaderboardEntry;
  isCurrentUser: boolean;
}) {
  return (
    <tr className={cn(isCurrentUser ? "bg-neutral-50 text-ink" : "text-neutral-700 hover:bg-neutral-50")}>
      <td className="px-2 py-3 font-mono text-xs font-semibold text-ink tabular-nums sm:px-4 sm:text-sm">
        #{entry.rank}
      </td>
      <td className="px-2 py-3 text-sm sm:px-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Link
            href={`/players/${entry.user_id}`}
            className="font-semibold text-ink underline-offset-2 hover:underline"
          >
            @{entry.username}
          </Link>
          {isCurrentUser && (
            <Badge variant="solid" className="normal-case tracking-normal">
              You
            </Badge>
          )}
        </div>
        <p className="mt-1 text-[10px] text-neutral-500 sm:hidden">
          {entry.predictions_made} picks · {entry.exact_scores} exact
        </p>
      </td>
      <td className="hidden px-4 py-3 text-right font-mono text-sm tabular-nums sm:table-cell">
        {entry.predictions_made}
      </td>
      <td className="hidden px-4 py-3 text-right font-mono text-sm tabular-nums md:table-cell">
        {entry.exact_scores}
      </td>
      <td className="px-2 py-3 text-right font-mono text-xs font-semibold text-ink tabular-nums sm:px-4 sm:text-sm">
        {entry.total_points}
      </td>
    </tr>
  );
}
