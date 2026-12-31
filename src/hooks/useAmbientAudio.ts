import { useCallback, useEffect, useRef, useState } from "react";

const PREF_KEY = "music";
const FADE_IN_MS = 1400;
const FADE_OUT_MS = 900;

type Options = { src: string; volume: number };
export type AmbientStatus = "checking" | "unavailable" | "off" | "playing";

/**
 * Optional ambient music.
 *  - Never autoplays. Playback only starts from an explicit click on the control.
 *  - The preference ("on"/"off") is remembered, but a returning visitor still has to click once
 *    (browsers block sound without a gesture, and we don't want surprise audio). `resumeHint`
 *    tells the UI the visitor had it on last time.
 *  - Honest availability: the file is probed first; if it is missing, status is "unavailable".
 *  - Fades in and out; pauses while the tab is hidden and resumes when it returns.
 */
export function useAmbientAudio({ src, volume }: Options) {
  const [status, setStatus] = useState<AmbientStatus>("checking");
  const [resumeHint, setResumeHint] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const raf = useRef<number | null>(null);
  const resumeOnVisible = useRef(false);

  // 1) Probe: only treat the track as available if the server really returns audio.
  useEffect(() => {
    // The build already knows the file is absent: skip the request (avoids a pointless 404).
    if (!__MUSIC_PRESENT__) {
      setStatus("unavailable");
      return;
    }
    let cancelled = false;
    fetch(src, { method: "HEAD" })
      .then((res) => {
        const type = res.headers.get("content-type") ?? "";
        const ok = res.ok && (type.startsWith("audio/") || type.includes("ogg"));
        if (cancelled) return;
        setStatus(ok ? "off" : "unavailable");
        if (!ok && import.meta.env.DEV) {
          console.info(`[music] No audio file found at ${src}. Add a licensed or original track there (see README).`);
        }
        if (ok) {
          try { setResumeHint(localStorage.getItem(PREF_KEY) === "on"); } catch { /* storage unavailable */ }
        }
      })
      .catch(() => !cancelled && setStatus("unavailable"));
    return () => { cancelled = true; };
  }, [src]);

  const fadeTo = useCallback((target: number, ms: number, done?: () => void) => {
    if (raf.current) cancelAnimationFrame(raf.current);
    const el = audio.current;
    if (!el) return;
    const from = el.volume;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      el.volume = Math.max(0, Math.min(1, from + (target - from) * t));
      if (t < 1) raf.current = requestAnimationFrame(step);
      else { raf.current = null; done?.(); }
    };
    raf.current = requestAnimationFrame(step);
  }, []);

  const start = useCallback(async () => {
    if (!audio.current) {
      const el = new Audio(src);
      el.loop = true;
      el.preload = "auto";
      el.volume = 0;
      el.addEventListener("error", () => {
        setStatus("unavailable");
        audio.current = null;
      });
      audio.current = el;
    }
    try {
      await audio.current.play();
    } catch (err) {
      if ((err as DOMException)?.name === "NotSupportedError") {
        // The file exists but is not playable audio: say so instead of silently doing nothing.
        audio.current = null;
        setStatus("unavailable");
      } else {
        setStatus("off"); // e.g. blocked by the browser: stay honestly off so the visitor can retry
      }
      return false;
    }
    fadeTo(volume, FADE_IN_MS);
    setStatus("playing");
    setResumeHint(false);
    return true;
  }, [src, volume, fadeTo]);

  const stop = useCallback(() => {
    setStatus("off");
    fadeTo(0, FADE_OUT_MS, () => audio.current?.pause());
  }, [fadeTo]);

  const toggle = useCallback(async () => {
    if (status === "playing") {
      stop();
      try { localStorage.setItem(PREF_KEY, "off"); } catch { /* ignore */ }
    } else if (status === "off") {
      if (await start()) {
        try { localStorage.setItem(PREF_KEY, "on"); } catch { /* ignore */ }
      }
    }
  }, [status, start, stop]);

  // 2) Pause while the tab is hidden; resume on return (only if it was playing).
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && status === "playing") {
        resumeOnVisible.current = true;
        if (raf.current) cancelAnimationFrame(raf.current);
        audio.current?.pause();
        if (audio.current) audio.current.volume = 0;
        setStatus("off");
      } else if (!document.hidden && resumeOnVisible.current) {
        resumeOnVisible.current = false;
        void start();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [status, start]);

  // 3) Clean up on unmount.
  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    audio.current?.pause();
  }, []);

  return { status, resumeHint, toggle };
}
