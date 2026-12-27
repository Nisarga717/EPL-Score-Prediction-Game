import Link from "next/link";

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
    <tr
      className={
        isCurrentUser
          ? "bg-emerald-50/70 font-medium text-neutral-900"
          : "hover:bg-neutral-50 text-neutral-700"
      }
    >
      <td className="px-4 py-3 text-sm font-bold tabular-nums text-neutral-900">
        #{entry.rank}
      </td>
      <td className="px-4 py-3 text-sm">
        <Link
          href={`/players/${entry.user_id}`}
          className="font-semibold text-neutral-900 underline-offset-2 hover:underline"
        >
          @{entry.username}
        </Link>
        {isCurrentUser && (
          <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
            You
          </span>
        )}
      </td>
      <td className="px-4 py-3 text-right text-sm tabular-nums">
        {entry.predictions_made}
      </td>
      <td className="px-4 py-3 text-right text-sm tabular-nums">
        {entry.exact_scores}
      </td>
      <td className="px-4 py-3 text-right text-sm font-bold tabular-nums text-neutral-900">
        {entry.total_points}
      </td>
    </tr>
  );
}