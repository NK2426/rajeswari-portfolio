"use client";

import { useEffect, useRef } from "react";

/**
 * The "neural" background from the design mockup: drifting blue nodes joined by
 * teal links, plus links that reach toward the mouse pointer.
 */
export default function NeuralBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const x = c.getContext("2d");
    if (!x) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, raf = 0;
    let P: { x: number; y: number; vx: number; vy: number }[] = [];
    const mouse = { x: -9999, y: -9999 };

    const size = () => {
      W = c.width = window.innerWidth * dpr;
      H = c.height = window.innerHeight * dpr;
      const n = window.innerWidth < 700 ? 40 : 70;
      P = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.5 * dpr, vy: (Math.random() - 0.5) * 0.5 * dpr,
      }));
    };

    const draw = (move: boolean) => {
      const D = 150 * dpr, M = 200 * dpr;
      x.clearRect(0, 0, W, H);
      for (const p of P) {
        if (!move) break;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      x.lineWidth = dpr;
      for (let i = 0; i < P.length; i++) {
        for (let j = i + 1; j < P.length; j++) {
          const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < D) {
            x.strokeStyle = `rgba(45,212,191,${(1 - d / D) * 0.35})`;
            x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
          }
        }
        const p = P[i], dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < M) {
          x.strokeStyle = `rgba(96,165,250,${(1 - dm / M) * 0.6})`;
          x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(mouse.x, mouse.y); x.stroke();
        }
      }
      x.fillStyle = "#60a5fa";
      for (const p of P) { x.beginPath(); x.arc(p.x, p.y, 2 * dpr, 0, 7); x.fill(); }
    };

    const loop = () => { draw(true); raf = requestAnimationFrame(loop); };
    const start = () => { cancelAnimationFrame(raf); if (reduce) draw(false); else if (!document.hidden) loop(); };
    const onMove = (e: MouseEvent) => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };

    size(); start();
    window.addEventListener("resize", () => { size(); start(); });
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={ref} className="net" aria-hidden="true" />;
}
