"use client";

import { useEffect, useRef } from "react";

/**
 * Rajeswari's "RG" monogram built from network nodes, in the same style as the
 * background. Nodes fly in from random points and settle into the letters; the
 * mouse pushes them away and they drift back.
 */
export default function ParticleMonogram({ text = "RG" }: { text?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const x = c.getContext("2d");
    if (!x) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, raf = 0, alive = true;
    type P = { x: number; y: number; tx: number; ty: number; vx: number; vy: number };
    let P: P[] = [];
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const r = c.getBoundingClientRect();
      // Whole pixels: a fractional width would break the pixel index maths below.
      W = c.width = Math.floor(r.width * dpr);
      H = c.height = Math.floor(r.height * dpr);
      // Draw the letters off-screen and sample their pixels for node targets.
      const off = document.createElement("canvas");
      off.width = W; off.height = H;
      const o = off.getContext("2d")!;
      const family = getComputedStyle(document.body).fontFamily;
      o.fillStyle = "#fff";
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.font = `800 ${Math.round(H * 0.62)}px ${family}`;
      o.fillText(text, W / 2, H / 2 + H * 0.02);
      const data = o.getImageData(0, 0, W, H).data;
      const step = Math.round(10 * dpr);
      const targets: [number, number][] = [];
      for (let y = 0; y < H; y += step)
        for (let xx = 0; xx < W; xx += step)
          if (data[(y * W + xx) * 4 + 3] > 128)
            // jitter each point a little so the letters read as a network, not a grid
            targets.push([xx + (Math.random() - 0.5) * step * 0.7, y + (Math.random() - 0.5) * step * 0.7]);
      P = targets.map(([tx, ty]) => ({
        x: reduce ? tx : Math.random() * W, y: reduce ? ty : Math.random() * H,
        tx, ty, vx: 0, vy: 0,
      }));
    };

    const frame = () => {
      const R = 70 * dpr, L = 17 * dpr, t = performance.now() / 1000;
      x.clearRect(0, 0, W, H);
      for (let k = 0; k < P.length; k++) {
        const p = P[k];
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < R) { const f = (1 - d / R) * 6 * dpr; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
        // slow "breathing" drift around each target
        const bx = Math.sin(t * 0.9 + k) * 1.6 * dpr, by = Math.cos(t * 0.7 + k * 1.3) * 1.6 * dpr;
        p.vx += (p.tx + bx - p.x) * 0.045; p.vy += (p.ty + by - p.y) * 0.045;
        p.vx *= 0.82; p.vy *= 0.82;
        p.x += p.vx; p.y += p.vy;
      }
      x.lineWidth = dpr;
      for (let i = 0; i < P.length; i++) {
        const a = P[i];
        for (let j = i + 1; j < P.length; j++) {
          const b = P[j], dx = a.x - b.x;
          if (dx > L || dx < -L) continue;
          const d = Math.hypot(dx, a.y - b.y);
          if (d < L) { x.strokeStyle = `rgba(45,212,191,${(1 - d / L) * 0.55})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
        }
      }
      for (const p of P) {
        const off = Math.min(Math.hypot(p.x - p.tx, p.y - p.ty) / (40 * dpr), 1);
        x.fillStyle = off > 0.3 ? "#a78bfa" : "#60a5fa";
        x.beginPath(); x.arc(p.x, p.y, 1.8 * dpr, 0, 7); x.fill();
      }
      if (alive && !reduce) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: MouseEvent) => {
      const r = c.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) * dpr; mouse.y = (e.clientY - r.top) * dpr;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const start = () => { cancelAnimationFrame(raf); build(); frame(); };

    document.fonts.ready.then(() => alive && start());
    window.addEventListener("resize", start);
    c.addEventListener("mousemove", onMove);
    c.addEventListener("mouseleave", onLeave);
    return () => {
      alive = false; cancelAnimationFrame(raf);
      window.removeEventListener("resize", start);
      c.removeEventListener("mousemove", onMove);
      c.removeEventListener("mouseleave", onLeave);
    };
  }, [text]);

  return <canvas ref={ref} className="mono-canvas" role="img" aria-label="RG monogram made of network nodes" />;
}
