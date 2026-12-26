"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { HubProvider } from "./store";
import DoctorDock from "./DoctorDock";
import { Aurora } from "./ui";
import styles from "./Hub.module.css";

// Wraps every page of the doctor area: shared data, the glass dock, and room for the dock.
const DoctorShell = ({ children }: { children: ReactNode }) => {
  // Inside one conversation the dock goes away (like WhatsApp) so the message box has room.
  const inChat = /^\/dashboard\/doctors\/messages\/[^/]+/.test(usePathname());
  return (
  <HubProvider>
    <div className={`${styles.stage} ${inChat ? styles.stageChat : ""}`}>
      <Aurora />
      {children}
    </div>
    {!inChat && <DoctorDock />}
  </HubProvider>
  );
};

export default DoctorShell;
