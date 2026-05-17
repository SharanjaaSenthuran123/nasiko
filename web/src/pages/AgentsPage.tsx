import { useCallback, useEffect, useMemo, useState } from "react";
import { MOCK_AGENTS } from "@/data/mockAgents";
import { AgentsTable } from "@/components/agents/AgentsTable";
import type { AgentLifecycleStatus, AgentSource, AgentSummary } from "@/types/agents";

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

async function fetchAgents(): Promise<AgentSummary[]> {
  await delay(480);
  return [...MOCK_AGENTS];
}

const ALL_SOURCES: AgentSource[] = ["registry", "upload", "github", "n8n"];
const ALL_STATUSES: AgentLifecycleStatus[] = [
  "active",
  "building",
  "deploying",
  "idle",
  "error",
];

export function AgentsPage() {
  const [agents, setAgents] = useState<AgentSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [query, setQuery] = useState("");
  const [sources, setSources] = useState<ReadonlySet<AgentSource>>(() => new Set(ALL_SOURCES));
  const [statuses, setStatuses] = useState<ReadonlySet<AgentLifecycleStatus>>(
    () => new Set(ALL_STATUSES),
  );

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const next = await fetchAgents();
      setAgents(next);
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return agents.filter((a) => {
      if (!sources.has(a.source)) return false;
      if (!statuses.has(a.status)) return false;
      if (!q) return true;
      const blob = `${a.name} ${a.description} ${a.tags.join(" ")}`.toLowerCase();
      return blob.includes(q);
    });
  }, [agents, query, sources, statuses]);

  const stats = useMemo(() => {
    const total = filtered.length;
    const active = filtered.filter((a) => a.status === "active").length;
    const attention = filtered.filter((a) => a.status === "error" || a.status === "building").length;
    return { total, active, attention };
  }, [filtered]);

  const toggleSource = (s: AgentSource) => {
    setSources((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  };

  const toggleStatus = (s: AgentLifecycleStatus) => {
    setStatuses((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
  };

  const formatTs = (d: Date | null) =>
    d
      ? new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "medium" }).format(d)
      : "—";

  return (
    <>
      <header className="border-b border-[var(--nasiko-border)] bg-[var(--nasiko-header)] backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[var(--nasiko-fg)] sm:text-3xl">
              Agents
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Skeleton view aligned with Nasiko registry and upload APIs — wire to{" "}
              <code className="rounded bg-[var(--nasiko-muted)] px-1.5 py-0.5 text-[13px]">
                /api/v1/registry
              </code>{" "}
              when authenticated.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void load()}
            disabled={loading}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm ring-2 ring-blue-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-blue-500 dark:hover:bg-blue-400"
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
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Last updated:{" "}
            <span className="font-semibold text-[var(--nasiko-fg)]">
              {formatTs(lastUpdated)}
            </span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500">
            Showing <span className="font-semibold text-[var(--nasiko-fg)]">{filtered.length}</span>
            /
            <span className="font-semibold text-[var(--nasiko-fg)]">{agents.length}</span> agents
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <MetricCard title="Listed" value={stats.total.toString()} subtitle="Matches filters" />
          <MetricCard title="Healthy" value={stats.active.toString()} subtitle="Status: Active" tone="positive" />
          <MetricCard
            title="Needs attention"
            value={stats.attention.toString()}
            subtitle="Building or error"
            tone={stats.attention > 0 ? "warn" : "neutral"}
          />
        </div>

        <section className="space-y-4 rounded-2xl border border-[var(--nasiko-border)] bg-[var(--nasiko-card)] p-4 shadow-sm sm:p-6 dark:shadow-none">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <label className="block flex-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Search agents
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Name, tag, description…"
                className="mt-1.5 w-full rounded-xl border border-[var(--nasiko-border)] bg-[var(--nasiko-field)] px-3 py-2 text-[var(--nasiko-fg)] outline-none ring-blue-500/30 focus:ring-4"
                type="search"
                autoComplete="off"
              />
            </label>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-500">
                Source
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {ALL_SOURCES.map((s) => (
                  <FilterChip
                    key={s}
                    active={sources.has(s)}
                    onClick={() => toggleSource(s)}
                    label={labelSource(s)}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-500">
                Status
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {ALL_STATUSES.map((s) => (
                  <FilterChip
                    key={s}
                    active={statuses.has(s)}
                    onClick={() => toggleStatus(s)}
                    label={labelStatus(s)}
                  />
                ))}
              </div>
            </div>
          </div>
          {sources.size === 0 || statuses.size === 0 ? (
            <p className="text-sm text-amber-800 dark:text-amber-200">
              Choose at least one source and status to see agents.
            </p>
          ) : null}
        </section>

        {loading ? (
          <div
            className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--nasiko-border)] bg-[var(--nasiko-muted)] px-6 py-16 text-center"
            role="status"
          >
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-500 border-t-transparent dark:border-blue-400" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Loading agents…</p>
          </div>
        ) : filtered.length === 0 ? (
          <EmptyAgents />
        ) : (
          <AgentsTable rows={filtered} />
        )}
      </main>
    </>
  );
}

function MetricCard({
  title,
  value,
  subtitle,
  tone = "neutral",
}: {
  title: string;
  value: string;
  subtitle: string;
  tone?: "neutral" | "positive" | "warn";
}) {
  const accent =
    tone === "positive"
      ? "from-emerald-500/15 to-transparent dark:from-emerald-400/15"
      : tone === "warn"
        ? "from-amber-500/18 to-transparent dark:from-amber-400/12"
        : "from-blue-500/15 to-transparent dark:from-blue-400/15";
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--nasiko-border)] bg-[var(--nasiko-card)] p-4 shadow-sm dark:shadow-none">
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent}`} aria-hidden />
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {title}
      </p>
      <p className="mt-2 text-3xl font-bold text-[var(--nasiko-fg)]">{value}</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
        active
          ? "border-blue-500 bg-blue-50 text-blue-900 dark:border-blue-400 dark:bg-blue-950/40 dark:text-blue-100"
          : "border-[var(--nasiko-border)] bg-[var(--nasiko-muted)] text-slate-600 hover:border-slate-400 dark:text-slate-400",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

function labelSource(s: AgentSource) {
  const map: Record<AgentSource, string> = {
    registry: "Registry",
    upload: "Upload",
    github: "GitHub",
    n8n: "n8n",
  };
  return map[s];
}

function labelStatus(s: AgentLifecycleStatus) {
  const map: Record<AgentLifecycleStatus, string> = {
    active: "Active",
    building: "Building",
    deploying: "Deploying",
    idle: "Idle",
    error: "Error",
  };
  return map[s];
}

function EmptyAgents() {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--nasiko-border)] bg-[var(--nasiko-muted)] px-6 py-14 text-center">
      <p className="text-lg font-semibold text-[var(--nasiko-fg)]">No agents match</p>
      <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
        Clear the search query or widen your source and status filters.
      </p>
    </div>
  );
}
