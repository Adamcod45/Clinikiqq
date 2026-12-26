"use client";

import { useRef, useState } from "react";
import { fmtDur } from "./util";
import styles from "./Hub.module.css";

const BARS = 26;
// Same bars every time for the same message, so it looks like a real waveform
const heights = (seed: string) =>
  Array.from({ length: BARS }, (_, i) => 22 + ((seed.charCodeAt(i % seed.length) * (i + 3)) % 70));

const VoiceBubble = ({ id, src, dur }: { id: string; src: string; dur: number }) => {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (playing) a.pause();
    else a.play().catch(() => setFailed(true));
  };

  const shown = playing || progress > 0 ? (audio.current?.currentTime ?? 0) : dur;

  return (
    <div className={styles.voice}>
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setProgress(0); }}
        onTimeUpdate={(e) => setProgress(Math.min(1, e.currentTarget.currentTime / Math.max(dur, 1)))}
        onError={() => setFailed(true)}
      />
      <button type="button" className={styles.play} onClick={toggle} aria-label={playing ? "Pause voice note" : "Play voice note"}>
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        )}
      </button>
      <div className={styles.bars} aria-hidden="true">
        {heights(id).map((h, i) => (
          <i key={i} className={i / BARS < progress ? styles.on : ""} style={{ height: `${h}%` }} />
        ))}
      </div>
      <small className={styles.vdur}>{failed ? "Can’t play" : fmtDur(shown)}</small>
    </div>
  );
};

export default VoiceBubble;
