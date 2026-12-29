import { Card } from "@/components/ui/Card";

export interface DashboardStat {
  label: string;
  value: string;
  detail: string;
  accent?: "positive" | "negative";
}

export function DashboardStats({ stats }: { stats: DashboardStat[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="p-5">
          <p className="text-xs font-medium tracking-wide text-neutral-500 uppercase">
            {stat.label}
          </p>
          <p
            className={`mt-3 font-mono text-3xl font-semibold tabular-nums ${
              stat.accent === "positive"
                ? "text-emerald-700"
                : stat.accent === "negative"
                  ? "text-rose-700"
                  : "text-ink"
            }`}
          >
            {stat.value}
          </p>
          <p className="mt-1 text-xs text-neutral-500">{stat.detail}</p>
        </Card>
      ))}
    </div>
  );
}
