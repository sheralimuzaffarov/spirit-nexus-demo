"use client";

import { memo } from "react";
import styles from "./capture-button.module.scss";

interface CaptureButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  isSuccess?: boolean;
  isError?: boolean;
  disabled?: boolean;
  "aria-label"?: string;
}

/**
 * CaptureButton component
 * Professional capture button with loading, success, and error states
 */
function CaptureButtonComponent({
  onClick,
  isLoading = false,
  isSuccess = false,
  isError = false,
  disabled = false,
  "aria-label": ariaLabel = "Capture anomaly",
}: CaptureButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      className={`${styles.button} ${isLoading ? styles.loading : ""} ${
        isSuccess ? styles.success : ""
      } ${isError ? styles.error : ""}`}
      onClick={onClick}
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-busy={isLoading}
    >
      {isLoading && (
        <span className={styles.spinner} aria-hidden="true">
          <span className={styles.spinnerCircle} />
        </span>
      )}
      {isSuccess && (
        <span className={styles.checkmark} aria-hidden="true">
          ✓
        </span>
      )}
      <span className={styles.text}>
        {isLoading ? "Capturing..." : isSuccess ? "Captured" : "Capture"}
      </span>
    </button>
  );
}

export const CaptureButton = memo(CaptureButtonComponent);

