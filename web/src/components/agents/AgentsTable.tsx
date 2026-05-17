import { AgentSourceBadge } from "@/components/agents/AgentSourceBadge";
import { AgentStatusBadge } from "@/components/agents/AgentStatusBadge";
import type { AgentSummary } from "@/types/agents";

function formatUpdated(iso?: string) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AgentsTable({ rows }: { rows: readonly AgentSummary[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-[var(--nasiko-border)] bg-[var(--nasiko-card)] shadow-nasiko dark:shadow-none">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead className="border-b border-[var(--nasiko-border)] bg-[var(--nasiko-muted)] text-xs uppercase tracking-wide text-slate-600 dark:text-slate-400">
          <tr>
            <th className="px-4 py-3 font-semibold sm:px-6">Agent</th>
            <th className="px-4 py-3 font-semibold sm:px-6">Source</th>
            <th className="px-4 py-3 font-semibold sm:px-6">Status</th>
            <th className="px-4 py-3 font-semibold sm:px-6">Version</th>
            <th className="px-4 py-3 font-semibold sm:px-6">Updated</th>
            <th className="hidden px-4 py-3 font-semibold xl:table-cell sm:px-6">Tags</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--nasiko-border)]">
          {rows.map((agent) => (
            <tr
              key={agent.id}
              className="align-top transition-colors hover:bg-[var(--nasiko-muted)]/70"
            >
              <td className="max-w-[min(28rem,calc(100vw-12rem))] px-4 py-4 sm:px-6">
                <div className="font-semibold text-[var(--nasiko-fg)]">{agent.name}</div>
                <div className="mt-1 line-clamp-2 text-slate-600 dark:text-slate-400">
                  {agent.description}
                </div>
                <div className="mt-2 flex flex-wrap gap-2 xl:hidden">
                  {agent.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--nasiko-muted)] px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </td>
              <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                <AgentSourceBadge source={agent.source} />
              </td>
              <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                <AgentStatusBadge status={agent.status} />
              </td>
              <td className="whitespace-nowrap px-4 py-4 font-mono text-[13px] text-[var(--nasiko-fg)] sm:px-6">
                {agent.version}
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-slate-600 dark:text-slate-400 sm:px-6">
                {formatUpdated(agent.updatedAt)}
              </td>
              <td className="hidden xl:table-cell xl:max-w-[12rem] xl:px-6 xl:py-4">
                <div className="flex flex-wrap gap-1.5">
                  {agent.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--nasiko-muted)] px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
