// Wraps every page under /dashboard with the top bar.
// There is no sign-in check for now; add one here when the backend is ready.

import type { ReactNode } from "react";
import DashboardHeader from "./DashboardHeader";
import styles from "./DashboardLayout.module.css";

export const metadata = { title: "Dashboard | clinikiQ", robots: { index: false } };

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <DashboardHeader />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
