/**
 * Development logger utility
 * Production-safe: no-op in production builds
 */

const isDevelopment = process.env.NODE_ENV === "development";

type LogLevel = "info" | "warn" | "error" | "debug";

interface LogEntry {
  level: LogLevel;
  message: string;
  data?: unknown;
  timestamp: number;
}

class Logger {
  private logs: LogEntry[] = [];
  private maxLogs = 100;

  /**
   * Log an info message
   */
  info(message: string, data?: unknown): void {
    if (!isDevelopment) return;
    this.addLog("info", message, data);
    console.log(`[INFO] ${message}`, data || "");
  }

  /**
   * Log a warning message
   */
  warn(message: string, data?: unknown): void {
    if (!isDevelopment) return;
    this.addLog("warn", message, data);
    console.warn(`[WARN] ${message}`, data || "");
  }

  /**
   * Log an error message
   */
  error(message: string, data?: unknown): void {
    if (!isDevelopment) return;
    this.addLog("error", message, data);
    console.error(`[ERROR] ${message}`, data || "");
  }

  /**
   * Log a debug message
   */
  debug(message: string, data?: unknown): void {
    if (!isDevelopment) return;
    this.addLog("debug", message, data);
    console.debug(`[DEBUG] ${message}`, data || "");
  }

  /**
   * Log SSE event
   */
  logSSE(event: string, data?: unknown): void {
    this.debug(`SSE: ${event}`, data);
  }

  /**
   * Log mutation event
   */
  logMutation(action: string, data?: unknown): void {
    this.debug(`Mutation: ${action}`, data);
  }

  /**
   * Get recent logs
   */
  getLogs(level?: LogLevel): LogEntry[] {
    if (level) {
      return this.logs.filter((log) => log.level === level);
    }
    return [...this.logs];
  }

  /**
   * Clear logs
   */
  clear(): void {
    this.logs = [];
  }

  private addLog(level: LogLevel, message: string, data?: unknown): void {
    this.logs.push({
      level,
      message,
      data,
      timestamp: Date.now(),
    });

    // Keep only recent logs
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }
  }
}

export const logger = new Logger();

