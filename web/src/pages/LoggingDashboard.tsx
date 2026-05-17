import { useCallback, useEffect, useMemo, useState } from "react";
import { MOCK_LOGS } from "@/data/mockLogs";
import type { LogEntry, LogLevel } from "@/types/logs";
import { LogFilters } from "@/components/logs/LogFilters";
import { LogSummaryCards, type LogSummaryStats } from "@/components/logs/LogSummaryCards";
import { LogTable } from "@/components/logs/LogTable";

const PAGE_SIZE_OPTIONS = [5, 10, 25] as const;
const ALL_LEVELS: LogLevel[] = ["INFO", "WARNING", "ERROR"];

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

/** Simulates a backend fetch so loading / refresh UX can be exercised locally */
async function fetchLogs(): Promise<LogEntry[]> {
  await delay(650);
  const copy = [...MOCK_LOGS];
  copy.sort(() => Math.random() - 0.5);
  return copy;
}

function formatRelativeUpdated(at: Date) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "medium",
  }).format(at);
}

export function LoggingDashboard() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [query, setQuery] = useState("");
  const [activeLevels, setActiveLevels] = useState<ReadonlySet<LogLevel>>(
    () => new Set(ALL_LEVELS),
  );
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<(typeof PAGE_SIZE_OPTIONS)[number]>(10);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const next = await fetchLogs();
      setLogs(next);
      setLastUpdated(new Date());
      setPage(1);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filteredLogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return logs.filter((log) => {
      if (!activeLevels.has(log.level)) return false;
      if (!q) return true;
      return log.message.toLowerCase().includes(q);
    });
  }, [logs, query, activeLevels]);

  const summary: LogSummaryStats = useMemo(() => {
    const byLevel: Record<LogLevel, number> = {
      INFO: 0,
      WARNING: 0,
      ERROR: 0,
    };
    for (const log of filteredLogs) {
      byLevel[log.level] += 1;
    }
    return { total: filteredLogs.length, byLevel };
  }, [filteredLogs]);

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / pageSize));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const paginatedLogs = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredLogs.slice(start, start + pageSize);
  }, [filteredLogs, page, pageSize]);

  const toggleLevel = useCallback((level: LogLevel) => {
    setActiveLevels((prev) => {
      const next = new Set(prev);
      if (next.has(level)) next.delete(level);
      else next.add(level);
      return next;
    });
    setPage(1);
  }, []);

  const onQueryChange = useCallback((value: string) => {
    setQuery(value);
    setPage(1);
  }, []);

  const emptyBecauseFilters =
    filteredLogs.length === 0 && logs.length > 0 && activeLevels.size === 0;

  return (
    <>
      <header className="border-b border-[var(--nasiko-border)] bg-[var(--nasiko-header)] backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
              Nasiko
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[var(--nasiko-fg)] sm:text-3xl">
              Simple Logging Dashboard
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Inspect platform activity with level filters, full-text search, and responsive layouts
              aligned with the Nasiko control-plane aesthetic.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void load()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm ring-2 ring-blue-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-blue-500 dark:hover:bg-blue-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
                aria-hidden
              >
                <path d="M21 12a9 9 0 1 1-3-6.7" strokeLinecap="round" />
                <path d="M21 3v6h-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Last updated:{" "}
            <span className="font-semibold text-[var(--nasiko-fg)]">
              {lastUpdated ? formatRelativeUpdated(lastUpdated) : "—"}
            </span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500">
            Showing{" "}
            <span className="font-semibold text-[var(--nasiko-fg)]">
              {filteredLogs.length.toLocaleString()}
            </span>{" "}
            matching entries
          </p>
        </div>

        <LogSummaryCards stats={summary} />

        <section className="rounded-2xl border border-[var(--nasiko-border)] bg-[var(--nasiko-card)] p-4 shadow-nasiko sm:p-6 dark:shadow-none">
          <LogFilters
            query={query}
            onQueryChange={onQueryChange}
            activeLevels={activeLevels}
            onToggleLevel={toggleLevel}
          />
        </section>

        {loading ? (
          <div
            className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--nasiko-border)] bg-[var(--nasiko-muted)] px-6 py-16 text-center"
            role="status"
            aria-live="polite"
          >
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-500 border-t-transparent dark:border-blue-400" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Loading logs…
            </p>
          </div>
        ) : emptyBecauseFilters ? (
          <EmptyState
            title="No levels selected"
            description="Choose at least one log level to populate the table."
          />
        ) : filteredLogs.length === 0 ? (
          <EmptyState
            title="No logs match your filters"
            description="Try clearing the search query or enabling additional log levels."
          />
        ) : (
          <>
            <LogTable rows={paginatedLogs} />

            <PaginationBar
              page={page}
              totalPages={totalPages}
              pageSize={pageSize}
              onPageChange={setPage}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setPage(1);
              }}
              totalRows={filteredLogs.length}
            />
          </>
        )}
      </main>
    </>
  );
}

function PaginationBar({
  page,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
  totalRows,
}: {
  page: number;
  totalPages: number;
  pageSize: (typeof PAGE_SIZE_OPTIONS)[number];
  onPageChange: (p: number) => void;
  onPageSizeChange: (s: (typeof PAGE_SIZE_OPTIONS)[number]) => void;
  totalRows: number;
}) {
  const start = totalRows === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalRows);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[var(--nasiko-border)] bg-[var(--nasiko-card)] px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Rows <span className="font-semibold text-[var(--nasiko-fg)]">{start}</span>–
        <span className="font-semibold text-[var(--nasiko-fg)]">{end}</span> of{" "}
        <span className="font-semibold text-[var(--nasiko-fg)]">{totalRows}</span>
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          Page size
          <select
            value={pageSize}
            onChange={(e) =>
              onPageSizeChange(Number(e.target.value) as (typeof PAGE_SIZE_OPTIONS)[number])
            }
            className="rounded-lg border border-[var(--nasiko-border)] bg-[var(--nasiko-field)] px-2 py-1 text-sm text-[var(--nasiko-fg)] outline-none ring-blue-500/30 focus:ring-4"
          >
            {PAGE_SIZE_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page <= 1}
            className="rounded-lg border border-[var(--nasiko-border)] px-3 py-1.5 text-sm font-semibold text-[var(--nasiko-fg)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:text-blue-300"
          >
            Previous
          </button>
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Page <span className="font-semibold text-[var(--nasiko-fg)]">{page}</span> /{" "}
            <span className="font-semibold text-[var(--nasiko-fg)]">{totalPages}</span>
          </span>
          <button
            type="button"
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page >= totalPages}
            className="rounded-lg border border-[var(--nasiko-border)] px-3 py-1.5 text-sm font-semibold text-[var(--nasiko-fg)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:text-blue-300"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--nasiko-border)] bg-[var(--nasiko-muted)] px-6 py-16 text-center">
      <div className="rounded-full bg-slate-200/80 p-4 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-8 w-8"
          aria-hidden
        >
          <path d="M9 6h6M9 12h6m-6 6h3" strokeLinecap="round" />
          <path d="M7 3h10a2 2 0 012 2v14l-4-2-4 2-4-2-4 2V5a2 2 0 012-2z" />
        </svg>
      </div>
      <div>
        <p className="text-lg font-semibold text-[var(--nasiko-fg)]">{title}</p>
        <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-400">{description}</p>
      </div>
    </div>
  );
}
