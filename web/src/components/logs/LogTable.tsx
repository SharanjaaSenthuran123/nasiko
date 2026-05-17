import type { LogEntry } from "@/types/logs";
import { LogLevelBadge } from "@/components/logs/LogLevelBadge";

interface LogTableProps {
  rows: LogEntry[];
}

function formatTimestamp(iso: string) {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(d);
  } catch {
    return iso;
  }
}

export function LogTable({ rows }: LogTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--nasiko-border)] bg-[var(--nasiko-card)] shadow-nasiko dark:shadow-none">
      <div className="max-h-[min(70vh,720px)] overflow-auto">
        <table className="min-w-[720px] w-full border-collapse text-left text-sm">
          <thead className="sticky top-0 z-10 bg-[var(--nasiko-table-header)] backdrop-blur supports-[backdrop-filter]:bg-[var(--nasiko-table-header)]">
            <tr className="border-b border-[var(--nasiko-border)] text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                Timestamp
              </th>
              <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                Level
              </th>
              <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                Service
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Message
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--nasiko-border)]">
            {rows.map((log) => (
              <tr
                key={log.id}
                className="transition-colors duration-150 hover:bg-slate-50/90 dark:hover:bg-slate-800/60"
              >
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                  {formatTimestamp(log.timestamp)}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <LogLevelBadge level={log.level} />
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-800 dark:text-slate-100">
                  {log.serviceName}
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{log.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
