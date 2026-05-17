import type { LogLevel } from "@/types/logs";

const LEVEL_TO_STYLE: Record<
  LogLevel,
  string
> = {
  INFO:
    "bg-blue-500/15 text-blue-700 ring-1 ring-inset ring-blue-500/25 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/20",
  WARNING:
    "bg-amber-500/15 text-amber-800 ring-1 ring-inset ring-amber-500/25 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-400/20",
  ERROR:
    "bg-red-500/15 text-red-700 ring-1 ring-inset ring-red-500/25 dark:bg-red-400/10 dark:text-red-300 dark:ring-red-400/20",
};

interface LogLevelBadgeProps {
  level: LogLevel;
}

export function LogLevelBadge({ level }: LogLevelBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide transition-transform duration-200 hover:scale-[1.02] ${LEVEL_TO_STYLE[level]}`}
      aria-label={`Log level ${level}`}
    >
      {level}
    </span>
  );
}
