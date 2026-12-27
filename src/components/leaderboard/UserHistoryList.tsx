import { TeamBadge } from "@/components/fixtures/TeamBadge";
import { formatKickoffLocal } from "@/lib/utils/kickoff";

export interface HistoryItem {
  id: string;
  pred_home_score: number;
  pred_away_score: number;
  points_earned: number;
  is_exact_score: boolean;
  fixture: {
    gameweek: number;
    kickoff_time: string;
    home_score: number | null;
    away_score: number | null;
    is_finished: boolean;
    is_scored: boolean;
    home_team: { name: string; short_name: string; code: number };
    away_team: { name: string; short_name: string; code: number };
  };
}

export function UserHistoryList({ items }: { items: HistoryItem[] }) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
        No locked or completed predictions to display yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs"
        >
          <div className="space-y-1">
            <p className="text-xs text-neutral-500">
              GW {item.fixture.gameweek} · {formatKickoffLocal(item.fixture.kickoff_time)}
            </p>
            <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
              <TeamBadge
                code={item.fixture.home_team.code}
                shortName={item.fixture.home_team.short_name}
              />
              <span>{item.fixture.home_team.name}</span>
              <span className="rounded bg-neutral-100 px-2 py-0.5 text-xs tabular-nums">
                {item.fixture.is_finished
                  ? `${item.fixture.home_score ?? 0}–${item.fixture.away_score ?? 0}`
                  : "vs"}
              </span>
              <span>{item.fixture.away_team.name}</span>
              <TeamBadge
                code={item.fixture.away_team.code}
                shortName={item.fixture.away_team.short_name}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="text-neutral-600 tabular-nums">
              Pick:{" "}
              <strong className="text-neutral-900">
                {item.pred_home_score}–{item.pred_away_score}
              </strong>
            </span>
            {item.fixture.is_scored && (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 tabular-nums">
                +{item.points_earned} pts
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}