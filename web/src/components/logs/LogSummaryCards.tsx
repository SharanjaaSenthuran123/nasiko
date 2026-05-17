import type { LogLevel } from "@/types/logs";

export interface LogSummaryStats {
  total: number;
  byLevel: Record<LogLevel, number>;
}

interface LogSummaryCardsProps {
  stats: LogSummaryStats;
}

function SummaryCard({
  label,
  value,
  accentClass,
}: {
  label: string;
  value: number;
  accentClass: string;
}) {
  return (
    <article
      className={`relative overflow-hidden rounded-2xl border border-[var(--nasiko-border)] bg-[var(--nasiko-card)] p-4 shadow-nasiko transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg dark:shadow-none ${accentClass}`}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-3xl font-bold tabular-nums text-[var(--nasiko-fg)]">
        {value.toLocaleString()}
      </p>
    </article>
  );
}

export function LogSummaryCards({ stats }: LogSummaryCardsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <SummaryCard label="Total (filtered)" value={stats.total} accentClass="" />
      <SummaryCard
        label="Info"
        value={stats.byLevel.INFO}
        accentClass="before:pointer-events-none before:absolute before:inset-y-0 before:right-0 before:w-1 before:bg-blue-500/70"
      />
      <SummaryCard
        label="Warnings"
        value={stats.byLevel.WARNING}
        accentClass="before:pointer-events-none before:absolute before:inset-y-0 before:right-0 before:w-1 before:bg-amber-500/70"
      />
      <SummaryCard
        label="Errors"
        value={stats.byLevel.ERROR}
        accentClass="before:pointer-events-none before:absolute before:inset-y-0 before:right-0 before:w-1 before:bg-red-500/70"
      />
    </div>
  );
}
