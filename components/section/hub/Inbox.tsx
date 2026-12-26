"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Avatar from "../avatar/Avatar";
import { PATIENTS, patientPhoto } from "../../../data/doctorsdata";
import { useHub } from "./store";
import { PageHead } from "./ui";
import { patientById, preview, timeAgo } from "./util";
import styles from "./Hub.module.css";

// The list of chats. Tap one to open it on its own page.
const Inbox = () => {
  const { ready, msgs, now } = useHub();
  const router = useRouter();
  const [adding, setAdding] = useState(false);

  if (!ready) return <div className={styles.page}><p className={styles.loading}>Loading chats…</p></div>;

  const ids = [...new Set(msgs.map((m) => m.patientId))]
    .map((id) => ({ id, last: msgs.filter((m) => m.patientId === id).at(-1)! }))
    .sort((a, b) => b.last.at.localeCompare(a.last.at));

  return (
    <div className={`${styles.page} ${styles.narrow}`}>
      <PageHead
        eyebrow="Chat"
        title="Messages"
        right={
          <button type="button" className={`${styles.primary} ${styles.headBtn}`} aria-label="New chat" onClick={() => setAdding((v) => !v)}>
            <span aria-hidden="true">+</span><span className={styles.btnTxt}> New chat</span>
          </button>
        }
      />

      {adding && (
        <select
          autoFocus
          className={styles.pick}
          defaultValue=""
          aria-label="Choose a patient"
          onChange={(e) => e.target.value && router.push(`/dashboard/doctors/messages/${e.target.value}`)}
        >
          <option value="" disabled>Choose a patient</option>
          {PATIENTS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      )}

      <ul className={`${styles.inbox} ${styles.rise}`} style={{ "--i": 1 } as React.CSSProperties}>
        {ids.length === 0 && <li className={styles.muted} style={{ padding: 16 }}>No chats yet. Tap + to start one.</li>}
        {ids.map(({ id, last }) => {
          const p = patientById(id)!;
          const unread = msgs.filter((m) => m.patientId === id && m.from === "patient" && !m.read).length;
          return (
            <li key={id}>
              <Link href={`/dashboard/doctors/messages/${id}`} className={styles.thread}>
                <Avatar src={patientPhoto(p)} name={p.name} size={46} />
                <span className={styles.rowText}>
                  <strong>{p.name}</strong>
                  <small>{last.from === "doctor" ? "You: " : ""}{preview(last)}</small>
                </span>
                <span className={styles.rowMeta}>
                  <small>{timeAgo(last.at, now)}</small>
                  {unread > 0 && <b className={styles.count}>{unread}</b>}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Inbox;
