"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ME } from "../../../data/doctorsdata";
import { clearProfile, loadProfile } from "../../../lib/profile";
import styles from "./DashboardHeader.module.css";

const DashboardHeader = () => {
  // Shows who registered on this device, or the demo doctor if nobody has.
  const [name, setName] = useState<string>(ME);
  const [role, setRole] = useState<string>("doctor");

  useEffect(() => {
    const p = loadProfile();
    if (p?.name) setName(p.name);
    if (p?.role) setRole(p.role);
  }, []);

  const initial = name.replace(/^Dr\.?\s+/i, "").trim().charAt(0).toUpperCase();

  return (
    <header className={styles.bar}>
      <Link href="/" className={styles.logo} aria-label="clinikiQ home">
        <Image src="/cliniQlogo_1.svg" alt="clinikiQ" width={40} height={40} />
      </Link>

      <div className={styles.right}>
        <span className={styles.avatar} aria-hidden="true">
          {initial}
        </span>
        <span className={styles.who}>
          <strong>{name}</strong>
          <small style={{ textTransform: "capitalize" }}>{role}</small>
        </span>
        <Link href="/login" className={styles.out} onClick={clearProfile}>
          Sign out Built By obAdam
        </Link>
      </div>
    </header>
  );
};

export default DashboardHeader;
