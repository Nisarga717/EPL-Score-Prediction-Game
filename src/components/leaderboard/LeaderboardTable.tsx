import { Card } from "@/components/ui/Card";
import { LeaderboardRow, type LeaderboardEntry } from "./LeaderboardRow";

export function LeaderboardTable({
  entries,
  currentUserId,
}: {
  entries: LeaderboardEntry[];
  currentUserId?: string;
}) {
  if (entries.length === 0) {
    return (
      <Card className="p-8 text-center text-sm text-neutral-500">
        No players on the leaderboard yet.
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-[11px] font-semibold tracking-[0.12em] text-neutral-500 uppercase">
            <tr>
              <th className="px-2 py-3 sm:px-4">Rank</th>
              <th className="px-2 py-3 sm:px-4">Player</th>
              <th className="hidden px-4 py-3 text-right sm:table-cell">Picks</th>
              <th className="hidden px-4 py-3 text-right md:table-cell">Exact</th>
              <th className="px-2 py-3 text-right sm:px-4">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {entries.map((entry) => (
              <LeaderboardRow
                key={entry.user_id}
                entry={entry}
                isCurrentUser={entry.user_id === currentUserId}
              />
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
