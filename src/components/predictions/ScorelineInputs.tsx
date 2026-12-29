"use client";

interface ScorelineInputsProps {
  homeTeamName: string;
  awayTeamName: string;
  predHomeScore: number;
  predAwayScore: number;
  disabled?: boolean;
  onChangeScore: (side: "home" | "away", nextScore: number) => void;
}

function ScoreBox({
  label,
  value,
  disabled,
  onChange,
}: {
  label: string;
  value: number;
  disabled?: boolean;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="text-xs font-medium text-neutral-500">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={disabled || value <= 0}
          onClick={() => onChange(value - 1)}
          className="h-9 w-9 rounded-lg border border-neutral-300 bg-white text-lg font-medium text-ink transition-colors hover:bg-neutral-50 disabled:opacity-40"
          aria-label={`Decrease ${label} goals`}
        >
          -
        </button>
        <span className="w-8 text-center font-mono text-xl font-semibold text-ink tabular-nums">
          {value}
        </span>
        <button
          type="button"
          disabled={disabled || value >= 9}
          onClick={() => onChange(value + 1)}
          className="h-9 w-9 rounded-lg border border-neutral-300 bg-white text-lg font-medium text-ink transition-colors hover:bg-neutral-50 disabled:opacity-40"
          aria-label={`Increase ${label} goals`}
        >
          +
        </button>
      </div>
    </div>
  );
}

export function ScorelineInputs({
  homeTeamName,
  awayTeamName,
  predHomeScore,
  predAwayScore,
  disabled,
  onChangeScore,
}: ScorelineInputsProps) {
  return (
    <div className="grid grid-cols-2 gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
      <ScoreBox
        label={homeTeamName}
        value={predHomeScore}
        disabled={disabled}
        onChange={(n) => onChangeScore("home", n)}
      />
      <ScoreBox
        label={awayTeamName}
        value={predAwayScore}
        disabled={disabled}
        onChange={(n) => onChangeScore("away", n)}
      />
    </div>
  );
}