"use client";

import { useState, useEffect } from "react";
import { logger } from "@/shared/lib/logger";
import styles from "./debug-panel.module.scss";

interface DebugPanelProps {
  sseConnected: boolean;
  lastUpdate: number;
}

/**
 * DebugPanel component (development only)
 * Toggleable panel showing SSE connection status, last update time, and logs
 */
export function DebugPanel({ sseConnected, lastUpdate }: DebugPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [logs, setLogs] = useState(logger.getLogs());

  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setLogs(logger.getLogs());
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen]);

  // Only show in development
  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  return (
    <div className={styles.container}>
      <button
        className={styles.toggleButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle debug panel"
      >
        {isOpen ? "▼" : "▲"} Debug
      </button>
      {isOpen && (
        <div className={styles.panel}>
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Connection Status</h3>
            <div className={styles.statusItem}>
              <span>SSE:</span>
              <span className={sseConnected ? styles.connected : styles.disconnected}>
                {sseConnected ? "Connected" : "Disconnected"}
              </span>
            </div>
            <div className={styles.statusItem}>
              <span>Last Update:</span>
              <span>{new Date(lastUpdate).toLocaleTimeString()}</span>
            </div>
          </div>
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>Recent Logs</h3>
              <button
                className={styles.clearButton}
                onClick={() => {
                  logger.clear();
                  setLogs([]);
                }}
              >
                Clear
              </button>
            </div>
            <div className={styles.logs}>
              {logs.slice(-10).reverse().map((log, index) => (
                <div key={index} className={styles.logEntry} data-level={log.level}>
                  <span className={styles.logTime}>
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </span>
                  <span className={styles.logLevel}>[{log.level}]</span>
                  <span className={styles.logMessage}>{log.message}</span>
                </div>
              ))}
              {logs.length === 0 && (
                <div className={styles.emptyLogs}>No logs yet</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

