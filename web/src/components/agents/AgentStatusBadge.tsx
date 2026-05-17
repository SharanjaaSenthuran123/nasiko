import type { AgentLifecycleStatus } from "@/types/agents";

const STYLES: Record<AgentLifecycleStatus, string> = {
  active:
    "bg-emerald-100 text-emerald-800 ring-emerald-500/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-400/20",
  building:
    "bg-amber-100 text-amber-900 ring-amber-500/25 dark:bg-amber-950/50 dark:text-amber-200 dark:ring-amber-400/20",
  deploying:
    "bg-sky-100 text-sky-900 ring-sky-500/25 dark:bg-sky-950/50 dark:text-sky-200 dark:ring-sky-400/20",
  idle: "bg-slate-100 text-slate-700 ring-slate-500/15 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-500/20",
  error: "bg-rose-100 text-rose-900 ring-rose-500/25 dark:bg-rose-950/50 dark:text-rose-200 dark:ring-rose-400/20",
};

const LABELS: Record<AgentLifecycleStatus, string> = {
  active: "Active",
  building: "Building",
  deploying: "Deploying",
  idle: "Idle",
  error: "Error",
};

export function AgentStatusBadge({ status }: { status: AgentLifecycleStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${STYLES[status]}`}
    >
      {LABELS[status]}
    </span>
  );
}
