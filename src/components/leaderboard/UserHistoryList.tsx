import { TeamBadge } from "@/components/fixtures/TeamBadge";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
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
      <Card className="p-8 text-center text-sm text-neutral-500">
        No locked or completed predictions to display yet.
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <Card key={item.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
          <div className="space-y-1">
            <p className="text-xs text-neutral-500">
              GW {item.fixture.gameweek} · {formatKickoffLocal(item.fixture.kickoff_time)}
            </p>
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <TeamBadge
                code={item.fixture.home_team.code}
                shortName={item.fixture.home_team.short_name}
              />
              <span>{item.fixture.home_team.name}</span>
              <span className="rounded-lg bg-neutral-100 px-2 py-0.5 font-mono text-xs tabular-nums">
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
            <span className="text-neutral-600">
              Pick:{" "}
              <strong className="font-mono text-ink tabular-nums">
                {item.pred_home_score}–{item.pred_away_score}
              </strong>
            </span>
            {item.fixture.is_scored && (
              <Badge variant="muted" className="font-mono normal-case tracking-normal">
                +{item.points_earned} pts
              </Badge>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
