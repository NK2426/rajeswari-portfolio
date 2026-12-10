"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&$₹<>/";

/* ---------- Text that decodes from random characters, like a model resolving an answer ---------- */
export function Scramble({ text, grad = "", as = "h2", className, onMount = false, delay = 0, speed = 1 }: {
  text: string; grad?: string; as?: "h1" | "h2" | "p" | "span"; className?: string; onMount?: boolean; delay?: number; speed?: number;
}) {
  const full = grad ? `${text} ${grad}` : text;
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(full);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (reduce || !(onMount || inView) || started) return;
    setStarted(true);
    let raf = 0;
    const t0 = performance.now() + delay * 1000;
    const dur = (500 + full.length * 28) / speed;
    const tick = (now: number) => {
      const p = Math.max(0, Math.min((now - t0) / dur, 1));
      const done = Math.floor(p * full.length);
      setOut(full.split("").map((ch, i) => (ch === " " || i < done ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(""));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, onMount, reduce, started, full, delay, speed]);

  const Tag = as as "h2";
  const hidden = !reduce && !started;
  const head = out.slice(0, text.length), tail = grad ? out.slice(text.length + 1) : "";
  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} className={`scramble ${className ?? ""}`} aria-label={full} style={{ opacity: hidden ? 0 : 1 }}>
      <span aria-hidden="true">{head}{grad && " "}{grad && <span className="grad">{tail}</span>}</span>
    </Tag>
  );
}

/* ---------- Gentle reveal on scroll ---------- */
type RV = "up" | "left" | "right" | "fade";
const REVEAL: Record<RV, Variants> = {
  up: { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
};
export function Reveal({ children, delay = 0, className, variant = "up" }: { children: ReactNode; delay?: number; className?: string; variant?: RV }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} variants={REVEAL[variant]} initial="hidden" whileInView="show"
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

/* ---------- Card with a scan line on first view and a tracing border on hover ---------- */
export function ScanCard({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={`panel scan ${className}`} initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease: EASE, delay }}>
      {!reduce && (
        <motion.span className="scanline" aria-hidden="true" initial={{ top: "0%", opacity: 0 }}
          whileInView={{ top: ["0%", "100%"], opacity: [0, 1, 0] }} viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: "easeInOut", delay: delay + 0.2 }} />
      )}
      {children}
    </motion.div>
  );
}

/* ---------- Rolling odometer digits ---------- */
export function Odometer({ value, suffix = "" }: { value: number; suffix?: string }) {
  const reduce = useReducedMotion();
  const digits = String(value).split("").map(Number);
  return (
    <span className="odo" aria-label={`${value}${suffix}`}>
      {digits.map((d, i) => (
        <span className="odo-col" key={i} aria-hidden="true">
          <motion.span className="odo-strip" initial={{ y: reduce ? `-${d * 10}%` : "0%" }} whileInView={{ y: `-${d * 10}%` }}
            viewport={{ once: true }} transition={{ duration: 1.8 + i * 0.3, ease: EASE }}>
            {Array.from({ length: 10 }, (_, k) => <span key={k}>{k}</span>)}
          </motion.span>
        </span>
      ))}
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}

/* ---------- Bars ---------- */
export function GrowBar({ left = "0%", width, className = "", children, delay = 0 }: { left?: string; width: string; className?: string; children?: ReactNode; delay?: number }) {
  return (
    <motion.i className={className} style={{ left }} initial={{ width: 0 }} whileInView={{ width }}
      viewport={{ once: true, amount: 0.6 }} transition={{ duration: 1.2, ease: EASE, delay }}>
      {children}
    </motion.i>
  );
}
export function ColumnBar({ h, delay = 0, actual }: { h: string; delay?: number; actual?: boolean }) {
  return (
    <motion.i className={actual ? "a" : ""} initial={{ height: 0 }} whileInView={{ height: h }}
      viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1, ease: EASE, delay }} />
  );
}

/* ---------- Line that draws itself as its container scrolls through the viewport ---------- */
export function DrawLine({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });
  const glowTop = useTransform(scaleY, v => `${v * 100}%`);
  return (
    <div className="spine" aria-hidden="true">
      <motion.i style={{ scaleY }} />
      <motion.b style={{ top: glowTop }} />
    </div>
  );
}
