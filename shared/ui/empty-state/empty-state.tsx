"use client";

import styles from "./empty-state.module.scss";

interface EmptyStateProps {
  icon?: string;
  title: string;
  message?: string;
}

/**
 * EmptyState component
 * Displays a friendly message when there's no data to show
 */
export function EmptyState({ icon = "🔍", title, message }: EmptyStateProps) {
  return (
    <div className={styles.container} role="status" aria-live="polite">
      <div className={styles.icon} aria-hidden="true">
        {icon}
      </div>
      <h3 className={styles.title}>{title}</h3>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}

