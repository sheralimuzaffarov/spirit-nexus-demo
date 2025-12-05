"use client";

import { useNotifications } from "@/shared/lib/notification-store";
import styles from "./notification.module.scss";

/**
 * NotificationContainer component
 * Displays toast notifications with proper ARIA live regions
 */
export function NotificationContainer() {
  const { notifications, removeNotification } = useNotifications();

  return (
    <div
      className={styles.container}
      role="region"
      aria-live="polite"
      aria-atomic="false"
      aria-label="Notifications"
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`${styles.notification} ${
            notification.type === "error"
              ? styles.error
              : styles.success
          }`}
          role="alert"
          aria-live={notification.type === "error" ? "assertive" : "polite"}
        >
          <span className={styles.message}>{notification.message}</span>
          <button
            className={styles.closeButton}
            onClick={() => removeNotification(notification.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                removeNotification(notification.id);
              }
            }}
            aria-label={`Close ${notification.type} notification`}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

