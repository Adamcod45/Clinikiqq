"use client";

// Record a voice note with the phone's microphone. Tap to start, tap to stop.
// Nothing leaves the phone until you send it.

import { useCallback, useEffect, useRef, useState } from "react";

export const MAX_SECONDS = 120;
export type Voice = { url: string; dur: number };

const pickMime = () => {
  if (typeof MediaRecorder === "undefined") return "";
  const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"];
  return types.find((t) => MediaRecorder.isTypeSupported(t)) ?? "";
};

const toDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

export const useVoiceNote = () => {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const startedAt = useRef(0);

  const release = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    setRecording(false);
  }, []);

  const start = useCallback(async () => {
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("Voice notes aren’t supported in this browser.");
      return;
    }
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = media;
      const mime = pickMime();
      const r = new MediaRecorder(media, mime ? { mimeType: mime } : undefined);
      chunks.current = [];
      r.ondataavailable = (e) => e.data.size > 0 && chunks.current.push(e.data);
      r.start();
      recorder.current = r;
      startedAt.current = Date.now();
      setSeconds(0);
      setRecording(true);
      timer.current = setInterval(() => setSeconds(Math.floor((Date.now() - startedAt.current) / 1000)), 250);
    } catch {
      release();
      setError("Allow microphone access in your browser to send voice notes.");
    }
  }, [release]);

  // keep = true gives back the recording, keep = false throws it away
  const stop = useCallback(
    (keep: boolean) =>
      new Promise<Voice | null>((resolve) => {
        const r = recorder.current;
        if (!r || r.state === "inactive") {
          release();
          resolve(null);
          return;
        }
        const dur = Math.max(1, Math.round((Date.now() - startedAt.current) / 1000));
        r.onstop = async () => {
          const blob = new Blob(chunks.current, { type: r.mimeType || "audio/webm" });
          chunks.current = [];
          release();
          if (!keep || blob.size === 0) return resolve(null);
          try {
            resolve({ url: await toDataUrl(blob), dur });
          } catch {
            resolve(null);
          }
        };
        r.stop();
      }),
    [release]
  );

  // Leaving the page while recording drops the recording and frees the microphone
  useEffect(() => () => void stop(false), [stop]);

  return { recording, seconds, error, start, stop };
};
