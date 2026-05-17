/** Canonical log levels surfaced in the dashboard filters */
export type LogLevel = "INFO" | "WARNING" | "ERROR";

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  serviceName: string;
  message: string;
}
