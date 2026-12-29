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
      <td className="px-4 py-3 font-mono text-sm font-semibold text-ink tabular-nums">
        #{entry.rank}
      </td>
      <td className="px-4 py-3 text-sm">
        <Link
          href={`/players/${entry.user_id}`}
          className="font-semibold text-ink underline-offset-2 hover:underline"
        >
          @{entry.username}
        </Link>
        {isCurrentUser && (
          <Badge variant="solid" className="ml-2">
            You
          </Badge>
        )}
      </td>
      <td className="px-4 py-3 text-right font-mono text-sm tabular-nums">{entry.predictions_made}</td>
      <td className="px-4 py-3 text-right font-mono text-sm tabular-nums">{entry.exact_scores}</td>
      <td className="px-4 py-3 text-right font-mono text-sm font-semibold text-ink tabular-nums">
        {entry.total_points}
      </td>
    </tr>
  );
}
