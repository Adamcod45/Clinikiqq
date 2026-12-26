"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import Avatar from "../avatar/Avatar";
import { first, patientPhoto } from "../../../data/doctorsdata";
import { useHub } from "./store";
import { MAX_SECONDS, useVoiceNote } from "./useVoiceNote";
import VoiceBubble from "./VoiceBubble";
import { fmtDur, patientById, timeOf } from "./util";
import styles from "./Hub.module.css";

const QUICK = ["Please come for review.", "Keep taking your drugs as I told you.", "Drink plenty of water and rest.", "Your test result is ready."];

// One patient's chat, on its own page.
const Conversation = ({ patientId }: { patientId: string }) => {
  const { ready, msgs, send, markRead, typing } = useHub();
  const voice = useVoiceNote();
  const [text, setText] = useState("");
  const [sms, setSms] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  const patient = patientById(patientId);
  const thread = msgs.filter((m) => m.patientId === patientId);

  useEffect(() => {
    markRead(patientId);
  }, [patientId, thread.length, markRead]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [thread.length, typing]);

  const sendVoice = async () => {
    const v = await voice.stop(true);
    if (v) send(patientId, "", false, v);
  };

  // A voice note stops by itself at the time limit and is sent
  useEffect(() => {
    if (voice.recording && voice.seconds >= MAX_SECONDS) void sendVoice();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voice.recording, voice.seconds]);

  if (!ready || !patient) return <div className={styles.page}><p className={styles.loading}>Opening chat…</p></div>;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    send(patientId, text.trim(), sms);
    setText("");
  };

  return (
    <div className={styles.convo}>
      <header className={styles.convoHead}>
        <Link href="/dashboard/doctors/messages" className={styles.back} aria-label="Back to chats">‹</Link>
        <Avatar src={patientPhoto(patient)} name={patient.name} size={40} />
        <div className={styles.convoWho}>
          <strong>{patient.name}</strong>
          <small>{patient.folderNo}</small>
        </div>
        <Link href={`/dashboard/doctors/schedule?patient=${patient.id}`} className={styles.ghost}>Set a date</Link>
      </header>

      <div className={styles.bubbles} aria-live="polite">
        {thread.length === 0 && <p className={styles.muted}>No messages yet. Say hello to {first(patient.name)}.</p>}
        {thread.map((m) => (
          <div key={m.id} className={`${styles.bubble} ${m.from === "doctor" ? styles.mine : styles.theirs}`}>
            {m.audio ? <VoiceBubble id={m.id} src={m.audio} dur={m.dur ?? 0} /> : <p>{m.text}</p>}
            <small>{timeOf(m.at)}{m.sms ? " · SMS" : ""}</small>
          </div>
        ))}
        {typing === patientId && (
          <div className={`${styles.bubble} ${styles.theirs} ${styles.typing}`} aria-label="Typing"><i /><i /><i /></div>
        )}
        <div ref={end} />
      </div>

      {voice.error && <p className={styles.voiceErr} role="alert">{voice.error}</p>}

      {voice.recording ? (
        <div className={styles.rec}>
          <button type="button" className={styles.recCancel} onClick={() => void voice.stop(false)} aria-label="Delete recording">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" /></svg>
          </button>
          <span className={styles.recDot} aria-hidden="true" />
          <span className={styles.recTime}>{fmtDur(voice.seconds)}</span>
          <span className={styles.recWave} aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span>
          <button type="button" className={styles.round} onClick={() => void sendVoice()} aria-label="Send voice note">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5v-6l9-2.5-9-2.5v-6L22 12z" /></svg>
          </button>
        </div>
      ) : (
        <>
          <div className={styles.quick}>
            <button type="button" aria-pressed={sms} className={sms ? styles.quickOn : ""} onClick={() => setSms((v) => !v)}>
              {sms ? "SMS on" : "Send as SMS"}
            </button>
            {QUICK.map((t) => <button key={t} type="button" onClick={() => setText(t)}>{t}</button>)}
          </div>
          <form className={styles.composer} onSubmit={submit}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={`Message ${first(patient.name)}`} aria-label="Message" maxLength={500} />
            {text.trim() ? (
              <button type="submit" className={styles.round} aria-label="Send">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5v-6l9-2.5-9-2.5v-6L22 12z" /></svg>
              </button>
            ) : (
              <button type="button" className={styles.round} onClick={() => void voice.start()} aria-label="Record a voice note">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" /></svg>
              </button>
            )}
          </form>
        </>
      )}
    </div>
  );
};

export default Conversation;
