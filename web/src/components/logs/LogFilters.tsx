import type { LogLevel } from "@/types/logs";

const LEVEL_ORDER: LogLevel[] = ["INFO", "WARNING", "ERROR"];

interface LogFiltersProps {
  query: string;
  onQueryChange: (value: string) => void;
  /** Active levels use Set membership for O(1) checks */
  activeLevels: ReadonlySet<LogLevel>;
  onToggleLevel: (level: LogLevel) => void;
}

export function LogFilters({
  query,
  onQueryChange,
  activeLevels,
  onToggleLevel,
}: LogFiltersProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="w-full lg:max-w-xl">
        <label
          htmlFor="log-search"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Search messages
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400 dark:text-slate-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
          </span>
          <input
            id="log-search"
            type="search"
            autoComplete="off"
            placeholder="Filter by message text…"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            className="block w-full rounded-xl border border-[var(--nasiko-border)] bg-[var(--nasiko-field)] py-2.5 pl-10 pr-3 text-sm text-[var(--nasiko-fg)] shadow-sm outline-none ring-blue-500/30 transition hover:border-slate-300 focus:border-blue-500 focus:ring-4 dark:border-slate-700 dark:bg-slate-950/60 dark:hover:border-slate-600"
          />
        </div>
      </div>

      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Filter by log level</legend>
        {LEVEL_ORDER.map((level) => {
          const active = activeLevels.has(level);
          return (
            <button
              key={level}
              type="button"
              onClick={() => onToggleLevel(level)}
              aria-pressed={active}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 ${
                active
                  ? "bg-blue-600 text-white shadow-sm ring-2 ring-blue-500/40 dark:bg-blue-500"
                  : "bg-slate-100 text-slate-600 ring-1 ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700"
              }`}
            >
              {level}
            </button>
          );
        })}
      </fieldset>
    </div>
  );
}
