import { MonitoringDashboard } from "@/widgets/monitoring-dashboard/ui/monitoring-dashboard";
import styles from "./page.module.scss";

export default function MonitoringPage() {
  return (
    <div className={styles.page}>
      <MonitoringDashboard />
    </div>
  );
}

