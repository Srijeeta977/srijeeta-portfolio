import { useEffect, useRef } from "react";

/**
 * A thin blue light streak that trails the mouse and fades away once it stops.
 *
 *  - One fixed, full-viewport <canvas> with pointer-events:none, so clicks, links, text selection and
 *    scrolling are never affected. The system cursor is left alone.
 *  - Pointer positions are stored with timestamps. A tapered line is drawn through the points younger than
 *    LIFE ms, so the head sits exactly on the pointer (no lag) and the tail dissolves.
 *  - The animation loop runs only while points are alive; it stops (and the canvas is cleared) when the
 *    pointer rests, so an idle page does no work.
 *  - Not mounted for touch-only devices (no hover / coarse pointer) or for prefers-reduced-motion.
 *  - Colour comes from the --streak CSS variable, so it follows the dark and light themes.
 */
const LIFE = 340; // ms a point stays visible
const MAX_POINTS = 28;

type Pt = { x: number; y: number; t: number };

export function CursorStreak() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const enabled = () => fine.matches && !reduce.matches;

    let pts: Pt[] = [];
    let raf = 0;
    let color = "#7aa6ff";
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const clear = () => ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const frame = (now: number) => {
      pts = pts.filter((p) => now - p.t < LIFE);
      clear();
      if (pts.length === 0) {
        // Rest: every point has faded, so stop the loop entirely.
        raf = 0;
        return;
      }
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = color;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const age = (now - b.t) / LIFE; // 0 (new) .. 1 (gone)
        const fade = Math.pow(1 - age, 1.6);
        const taper = i / pts.length; // thin at the tail, full at the head
        ctx.globalAlpha = fade * 0.95;
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.6 + taper * 2.2;
        ctx.shadowBlur = 8 + taper * 8;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !enabled()) return;
      const events = e.getCoalescedEvents?.() ?? [];
      const list = events.length ? events : [e];
      const now = performance.now();
      if (!raf) {
        // Starting a new streak: read the theme colour once (so a theme switch is picked up).
        color = getComputedStyle(document.documentElement).getPropertyValue("--streak").trim() || color;
      }
      for (const ev of list) pts.push({ x: ev.clientX, y: ev.clientY, t: now });
      if (pts.length > MAX_POINTS) pts = pts.slice(pts.length - MAX_POINTS);
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      pts = [];
      clear();
    };
    const onPrefChange = () => !enabled() && stop();

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", stop);
    fine.addEventListener("change", onPrefChange);
    reduce.addEventListener("change", onPrefChange);
    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", stop);
      fine.removeEventListener("change", onPrefChange);
      reduce.removeEventListener("change", onPrefChange);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      data-cursor-streak
      className="pointer-events-none fixed inset-0 z-[80] h-screen w-screen select-none"
    />
  );
}
