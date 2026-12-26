// /dashboard has no page of its own: send people to the doctor dashboard.

import { redirect } from "next/navigation";

export default function DashboardIndexPage() {
  redirect("/dashboard/doctors");
}
