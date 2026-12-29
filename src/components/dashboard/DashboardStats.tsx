import { Card } from "@/components/ui/Card";

export interface DashboardStat {
  label: string;
  value: string;
  detail: string;
  accent?: "positive" | "negative";
}

export function DashboardStats({ stats }: { stats: DashboardStat[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="min-w-0 p-3 sm:p-5">
          <p className="text-[10px] font-medium tracking-wide text-neutral-500 uppercase sm:text-xs">
            {stat.label}
          </p>
          <p
            className={`mt-2 font-mono text-2xl font-semibold tabular-nums sm:mt-3 sm:text-3xl ${
              stat.accent === "positive"
                ? "text-emerald-700"
                : stat.accent === "negative"
                  ? "text-rose-700"
                  : "text-ink"
            }`}
          >
            {stat.value}
          </p>
          <p className="mt-1 text-[10px] leading-4 text-neutral-500 sm:text-xs sm:leading-normal">
            {stat.detail}
          </p>
        </Card>
      ))}
    </div>
  );
}
