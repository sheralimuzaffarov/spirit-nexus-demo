"use client";

import styles from "./skeleton-card.module.scss";

/**
 * SkeletonCard component
 * Loading placeholder that matches the anomaly card layout
 */
export function SkeletonCard() {
  return (
    <div className={styles.card} aria-label="Loading anomaly card">
      <div className={styles.header}>
        <div className={styles.name} />
        <div className={styles.badge} />
      </div>
      <div className={styles.body}>
        <div className={styles.row}>
          <div className={styles.label} />
          <div className={styles.value} />
        </div>
        <div className={styles.row}>
          <div className={styles.label} />
          <div className={styles.value} />
        </div>
      </div>
      <div className={styles.footer}>
        <div className={styles.button} />
      </div>
    </div>
  );
}

