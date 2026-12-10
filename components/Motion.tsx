"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion, useReducedMotion, useScroll, useSpring, useVelocity, useTransform,
  useMotionValue, useAnimationFrame, type Variants,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Scroll progress bar ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

/* ---------- Soft glow that trails the cursor ---------- */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gx = innerWidth / 2, gy = innerHeight / 2, cx = gx, cy = gy, raf = 0;
    const onMove = (e: MouseEvent) => { gx = e.clientX; gy = e.clientY; el.style.opacity = "1"; };
    const follow = () => {
      cx += (gx - cx) * 0.14; cy += (gy - cy) * 0.14;
      el.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(follow);
    };
    addEventListener("mousemove", onMove); follow();
    return () => { cancelAnimationFrame(raf); removeEventListener("mousemove", onMove); };
  }, []);
  return <div className="cursor-glow" ref={ref} aria-hidden="true" />;
}

/* ---------- Words rise out of a mask, staggered ---------- */
export type Segment = { text: string; gradient?: boolean };
const word: Variants = {
  hidden: { y: "120%", opacity: 0, rotateZ: 4 },
  show: { y: "0%", opacity: 1, rotateZ: 0, transition: { duration: 0.8, ease: EASE } },
};
export function SplitText({ segments, as = "h2", className, onMount = false, delay = 0 }: {
  segments: Segment[]; as?: "h1" | "h2"; className?: string; onMount?: boolean; delay?: number;
}) {
  const reduce = useReducedMotion();
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  const words = segments.flatMap(s => s.text.split(/\s+/).filter(Boolean).map(t => ({ t, g: s.gradient })));
  if (reduce) {
    return <Tag className={className}>{segments.map((s, i) => s.gradient ? <span key={i} className="grad">{s.text}</span> : <Fragment key={i}>{s.text}</Fragment>)}</Tag>;
  }
  const trigger = onMount ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.4 } };
  return (
    <Tag className={className} initial="hidden" {...trigger} transition={{ delayChildren: delay, staggerChildren: 0.06 }}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split-mask">
            {/* gradient clip lives on an inner span so it isn't lost while the outer span transforms */}
            <motion.span className="split-inner" variants={word}>{w.g ? <span className="grad">{w.t}</span> : w.t}</motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}

/* ---------- Reveal on scroll ---------- */
type RV = "up" | "blur" | "scale" | "left" | "right" | "rotate";
const REVEAL: Record<RV, Variants> = {
  up: { hidden: { opacity: 0, y: 40, filter: "blur(6px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } },
  blur: { hidden: { opacity: 0, filter: "blur(14px)", scale: 1.04 }, show: { opacity: 1, filter: "blur(0px)", scale: 1 } },
  scale: { hidden: { opacity: 0, scale: 0.88, filter: "blur(6px)" }, show: { opacity: 1, scale: 1, filter: "blur(0px)" } },
  left: { hidden: { opacity: 0, x: -60, filter: "blur(6px)" }, show: { opacity: 1, x: 0, filter: "blur(0px)" } },
  right: { hidden: { opacity: 0, x: 60, filter: "blur(6px)" }, show: { opacity: 1, x: 0, filter: "blur(0px)" } },
  rotate: { hidden: { opacity: 0, y: 70, rotateX: -30, filter: "blur(6px)" }, show: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" } },
};
export function Reveal({ children, delay = 0, className, variant = "up" }: { children: ReactNode; delay?: number; className?: string; variant?: RV }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} variants={REVEAL[variant]} initial="hidden" whileInView="show"
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.85, ease: EASE, delay }}
      style={variant === "rotate" ? { transformPerspective: 1000 } : undefined}>
      {children}
    </motion.div>
  );
}

/* ---------- 3D tilt with pointer spotlight ---------- */
export function TiltCard({ children, className = "", max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${py * -max * 0.75}deg) rotateY(${px * max}deg) translateY(-4px)`;
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} className={`panel spot ${className}`} onMouseMove={onMove}
      onMouseLeave={() => { if (ref.current) ref.current.style.transform = ""; }}
      style={{ transition: "transform .25s cubic-bezier(.22,1,.36,1), border-color .3s", transformStyle: "preserve-3d" }}>
      {children}
    </div>
  );
}

/* ---------- Button that leans toward the pointer ---------- */
export function Magnetic({ children, className, href, strength = 0.3, external }: { children: ReactNode; className?: string; href: string; strength?: number; external?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine)").matches) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength * 1.2}px)`;
  };
  return (
    <a ref={ref} href={href} className={className} onMouseMove={onMove}
      onMouseLeave={() => { if (ref.current) ref.current.style.transform = ""; }}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      {children}
    </a>
  );
}

/* ---------- Count up when visible ---------- */
export function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setVal(target); return; }
    let done = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done) return;
      done = true;
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - t0) / 1600, 1);
        setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ---------- Bar that grows when visible ---------- */
export function GrowBar({ left = "0%", width, className = "", children, delay = 0 }: { left?: string; width: string; className?: string; children?: ReactNode; delay?: number }) {
  return (
    <motion.i className={className} style={{ left }} initial={{ width: 0 }} whileInView={{ width }}
      viewport={{ once: true, amount: 0.6 }} transition={{ duration: 1.2, ease: EASE, delay }}>
      {children}
    </motion.i>
  );
}

/* ---------- Column in the budget vs actual chart ---------- */
export function ColumnBar({ h, delay = 0, actual }: { h: string; delay?: number; actual?: boolean }) {
  return (
    <motion.i className={actual ? "a" : ""} initial={{ height: 0 }} whileInView={{ height: h }}
      viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1, ease: EASE, delay }} />
  );
}

/* ---------- Competency strip that speeds up and skews with scroll ---------- */
const wrap = (min: number, max: number, v: number) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };
export function Marquee({ items }: { items: string[] }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const smooth = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(smooth, [-2000, 2000], [-9, 9], { clamp: true });
  const dir = useRef(1);
  const reduce = useReducedMotion();
  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let by = dir.current * -3 * (delta / 1000);
    if (factor.get() < 0) dir.current = -1; else if (factor.get() > 0) dir.current = 1;
    by += dir.current * by * factor.get();
    baseX.set(baseX.get() + by);
  });
  const x = useTransform(baseX, v => `${wrap(-25, 0, v)}%`);
  const all = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee" aria-label={items.join(", ")}>
      <motion.div className="marquee-track" style={{ x, skewX: skew }} aria-hidden="true">
        {all.map((c, i) => <span key={i} className="marquee-item">{c}<span className="sep">✦</span></span>)}
      </motion.div>
    </div>
  );
}

/* ---------- Timeline rail that fills as you scroll ---------- */
export function TimelineRail({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <div className="rail"><motion.i style={{ scaleY }} /></div>;
}
