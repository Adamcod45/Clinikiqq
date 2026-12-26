// Wraps every doctor page with the shared data (appointments, notes, chats)
// and the glass dock at the bottom of the screen.

import type { ReactNode } from "react";
import DoctorShell from "../../../../components/section/hub/DoctorShell";

export default function DoctorsLayout({ children }: { children: ReactNode }) {
  return <DoctorShell>{children}</DoctorShell>;
}
