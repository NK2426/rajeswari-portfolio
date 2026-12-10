"use client";

import { useEffect, useRef } from "react";

export type Target = { x: number; y: number; color: string; group: number };

/**
 * The particle effect from the original RG monogram, generalised to any shape:
 * particles fly in from random points, settle on their targets with a slow
 * "breathing" drift, link to close neighbours, and scatter away from the mouse.
 * Targets are in viewBox units (viewW × viewH) and scaled to the canvas.
 */
export default function ParticleField({ targets, viewW, viewH, focus }: {
  targets: Target[]; viewW: number; viewH: number; focus: React.RefObject<number | null>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const host = c?.parentElement;
    if (!c || !host) return;
    const x = c.getContext("2d");
    if (!x) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, s = 1, raf = 0, alive = true;
    type P = { x: number; y: number; tx: number; ty: number; vx: number; vy: number; color: string; group: number };
    let P: P[] = [];
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const r = c.getBoundingClientRect();
      W = c.width = Math.floor(r.width * dpr);
      H = c.height = Math.floor(r.height * dpr);
      s = W / viewW;
      P = targets.map(t => {
        const tx = t.x * s, ty = t.y * s;
        return { x: reduce ? tx : Math.random() * W, y: reduce ? ty : Math.random() * H, tx, ty, vx: 0, vy: 0, color: t.color, group: t.group };
      });
    };

    const frame = () => {
      const R = 60 * dpr, L = 11 * s, t = performance.now() / 1000, f = focus.current;
      x.clearRect(0, 0, W, H);
      for (let k = 0; k < P.length; k++) {
        const p = P[k];
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < R && d > 0) { const push = (1 - d / R) * 6 * dpr; p.vx += (dx / d) * push; p.vy += (dy / d) * push; }
        const bx = Math.sin(t * 0.9 + k) * 1.4 * dpr, by = Math.cos(t * 0.7 + k * 1.3) * 1.4 * dpr;
        p.vx += (p.tx + bx - p.x) * 0.045; p.vy += (p.ty + by - p.y) * 0.045;
        p.vx *= 0.82; p.vy *= 0.82;
        p.x += p.vx; p.y += p.vy;
      }
      const alpha = (g: number) => (f === null || g === f || g < 0 ? 1 : 0.15);
      x.lineWidth = dpr;
      for (let i = 0; i < P.length; i++) {
        const a = P[i];
        for (let j = i + 1; j < P.length; j++) {
          const b = P[j], ddx = a.x - b.x;
          if (ddx > L || ddx < -L) continue;
          const d = Math.hypot(ddx, a.y - b.y);
          if (d < L) {
            x.strokeStyle = `rgba(45,212,191,${(1 - d / L) * 0.5 * Math.min(alpha(a.group), alpha(b.group))})`;
            x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
          }
        }
      }
      for (const p of P) {
        const off = Math.min(Math.hypot(p.x - p.tx, p.y - p.ty) / (30 * dpr), 1);
        x.globalAlpha = alpha(p.group);
        x.fillStyle = off > 0.35 ? "#a78bfa" : p.color;
        x.beginPath(); x.arc(p.x, p.y, 1.5 * dpr, 0, 7); x.fill();
      }
      x.globalAlpha = 1;
      if (alive && !reduce) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: MouseEvent) => {
      const r = c.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) * dpr; mouse.y = (e.clientY - r.top) * dpr;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const start = () => { cancelAnimationFrame(raf); build(); frame(); };

    start();
    window.addEventListener("resize", start);
    host.addEventListener("mousemove", onMove);
    host.addEventListener("mouseleave", onLeave);
    return () => {
      alive = false; cancelAnimationFrame(raf);
      window.removeEventListener("resize", start);
      host.removeEventListener("mousemove", onMove);
      host.removeEventListener("mouseleave", onLeave);
    };
  }, [targets, viewW, viewH, focus]);

  return <canvas ref={ref} className="pfield" aria-hidden="true" />;
}
