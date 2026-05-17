export type AgentLifecycleStatus =
  | "active"
  | "building"
  | "deploying"
  | "idle"
  | "error";

export type AgentSource = "registry" | "upload" | "github" | "n8n";

export interface AgentSummary {
  id: string;
  name: string;
  description: string;
  source: AgentSource;
  status: AgentLifecycleStatus;
  version: string;
  tags: readonly string[];
  /** ISO timestamp or human label */
  updatedAt?: string;
}
