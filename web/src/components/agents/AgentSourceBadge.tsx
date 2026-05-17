import type { AgentSource } from "@/types/agents";

const STYLES: Record<AgentSource, string> = {
  registry: "bg-violet-100 text-violet-900 dark:bg-violet-950/50 dark:text-violet-200",
  upload: "bg-fuchsia-100 text-fuchsia-900 dark:bg-fuchsia-950/45 dark:text-fuchsia-100",
  github: "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900",
  n8n: "bg-orange-100 text-orange-900 dark:bg-orange-950/45 dark:text-orange-100",
};

const LABELS: Record<AgentSource, string> = {
  registry: "Registry",
  upload: "Upload",
  github: "GitHub",
  n8n: "n8n",
};

export function AgentSourceBadge({ source }: { source: AgentSource }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${STYLES[source]}`}
    >
      {LABELS[source]}
    </span>
  );
}
