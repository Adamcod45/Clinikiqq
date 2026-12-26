// Placeholder so a clinic that just registered has somewhere to land.
// Build the real clinic dashboard here.

import Link from "next/link";

export const metadata = { title: "Clinic | clinikiQ" };

export default function ClinicsPage() {
  return (
    <div style={{ display: "grid", placeItems: "center", padding: "80px 20px", textAlign: "center" }}>
      <div style={{ maxWidth: 440 }}>
        <p style={{ margin: 0, fontFamily: "var(--font-geist-mono, monospace)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--primary)" }}>
          Clinics
        </p>
        <h1 style={{ margin: "8px 0 10px", fontSize: "2rem", letterSpacing: "-0.03em" }}>Your clinic dashboard is on its way</h1>
        <p style={{ margin: "0 0 22px", color: "#5b6573", lineHeight: 1.6 }}>
          Your clinic is registered. Managing doctors, patients and appointments in one place will appear here soon.
        </p>
        <Link href="/dashboard/doctors" style={{ display: "inline-block", padding: "12px 22px", borderRadius: 999, background: "var(--primary)", color: "#fff", fontWeight: 600, textDecoration: "none" }}>
          See the doctor dashboard
        </Link>
      </div>
    </div>
  );
}
