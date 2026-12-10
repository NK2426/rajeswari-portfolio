"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { NAV, SECTIONS, TYPED, QA, CHAPTERS } from "@/lib/content";
import { DrawLine } from "./Motion";

/** Renders **bold** markers as <b>. */
export function Rich({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}</>;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/* ---------- Top bar with her name ---------- */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV.map(n => n.id));
  useEffect(() => {
    const on = () => setScrolled(scrollY > 20);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <a className="brand" href="#top"><span className="badge">RG</span><span>Rajeswari Govindhan</span></a>
      <nav>
        {NAV.map(n => <a key={n.id} href={`#${n.id}`} className={active === n.id ? "active" : ""}>{n.label}</a>)}
      </nav>
      <a className="cta" href="#contact">Contact</a>
    </header>
  );
}

/* ---------- Section dots on the right, joined by a line ---------- */
const SECTION_IDS = SECTIONS.map(s => s.id);
export function SideDots() {
  const active = useActiveSection(SECTION_IDS);
  const idx = Math.max(0, SECTION_IDS.indexOf(active));
  return (
    <nav className="side-dots" aria-label="Sections">
      <span className="track-line"><motion.i animate={{ height: `${(idx / (SECTIONS.length - 1)) * 100}%` }} transition={{ duration: 0.6 }} /></span>
      {SECTIONS.map((s, i) => (
        <a key={s.id} href={`#${s.id}`} className={i <= idx ? "on" : ""} aria-current={i === idx ? "true" : undefined}>
          <span className="lbl">{s.label}</span>
        </a>
      ))}
    </nav>
  );
}

/* ---------- Typing line that cycles through phrases ---------- */
export function Typed() {
  const reduce = useReducedMotion();
  const [text, setText] = useState("");
  useEffect(() => {
    if (reduce) { setText(TYPED[1]); return; }
    let li = 0, ci = 0, del = false, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const line = TYPED[li];
      if (!del) {
        setText(line.slice(0, ++ci));
        if (ci === line.length) { del = true; t = setTimeout(tick, 2200); return; }
        t = setTimeout(tick, 32);
      } else {
        setText(line.slice(0, --ci));
        if (ci === 0) { del = false; li = (li + 1) % TYPED.length; t = setTimeout(tick, 400); return; }
        t = setTimeout(tick, 14);
      }
    };
    t = setTimeout(tick, 1800);
    return () => clearTimeout(t);
  }, [reduce]);
  return <p className="typed" aria-label={TYPED[1]}>{text}<span className="caret">▋</span></p>;
}

/* ---------- "My path": sticky visual that changes as each chapter scrolls past ---------- */
export function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
    }), { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const ch = CHAPTERS[active];
  return (
    <div className="story">
      <div className="story-visual">
        <div className="panel sv">
          <div className="sv-top">
            <span className="eyebrow">Chapter {ch.n} / 03</span>
            <span className="sv-years">{ch.years}</span>
          </div>
          <div className="sv-steps">{CHAPTERS.map((_, i) => <i key={i} className={i <= active ? "on" : ""} />)}</div>
          <AnimatePresence mode="wait">
            <motion.div key={active} className="sv-body" initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, filter: "blur(6px)" }} transition={{ duration: 0.45 }}>
              <h3>{ch.title}</h3>
              {active === 0 && <Ledger />}
              {active === 1 && <Bars />}
              {active === 2 && <Network />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="story-text">
        {CHAPTERS.map((c, i) => (
          <div key={c.n} className={`chapter${i === active ? " on" : ""}`} data-i={i} ref={el => { refs.current[i] = el; }}>
            <span className="ch-n">{c.n}</span>
            <span className="when">{c.years}</span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <ul>{c.points.map(p => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
function Ledger() {
  const rows = [["Budget proposal", "₹ 12.4L"], ["Monthly spend", "₹ 9.8L"], ["Reconciliation", "matched"], ["Internal audit", "clean"], ["Funding guidelines", "met"]];
  return (
    <div className="ledger">
      {rows.map(([a, b], i) => (
        <motion.div key={a} className="lrow" initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.12 }}>
          <span>{a}</span><span className="amt">{b}</span>
          <motion.span className="tick" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 + i * 0.12, type: "spring", stiffness: 400 }}>✓</motion.span>
        </motion.div>
      ))}
      <p className="note">illustrative</p>
    </div>
  );
}
function Bars() {
  const h = [38, 52, 46, 64, 58, 76, 88];
  return (
    <div className="minibars">
      {h.map((v, i) => <motion.i key={i} initial={{ height: 0 }} animate={{ height: `${v}%` }} transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />)}
      <span className="mb-l">people metrics → decisions</span>
    </div>
  );
}
function Network() {
  const n = [[40, 60], [120, 30], [200, 70], [90, 130], [180, 150], [260, 120], [150, 95]];
  const e = [[0, 1], [1, 2], [0, 3], [3, 6], [6, 1], [6, 4], [4, 5], [2, 5], [6, 2], [3, 4]];
  return (
    <svg className="mininet" viewBox="0 0 300 180">
      {e.map(([a, b], i) => (
        <motion.line key={i} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }} />
      ))}
      {n.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r={i === 6 ? 9 : 5} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + i * 0.07, type: "spring" }} className={i === 6 ? "hub" : ""} />
      ))}
    </svg>
  );
}

/* ---------- Experience: two-sided timeline around a centre line that draws as you scroll ---------- */
export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return <div className="zig" ref={ref}><DrawLine target={ref} />{children}</div>;
}
export function TimelineNode() {
  return (
    <motion.span className="znode" initial={{ scale: 0.4, opacity: 0.3 }} whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ amount: 1, margin: "0px 0px -35% 0px" }} transition={{ type: "spring", stiffness: 300, damping: 18 }} />
  );
}

/* ---------- Case studies that stack on top of each other while scrolling ---------- */
export function CaseStack({ children }: { children: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div className="stack" ref={ref}>
      {children.map((child, i) => (
        <StackCard key={i} i={i} n={children.length} progress={scrollYProgress}>{child}</StackCard>
      ))}
    </div>
  );
}
function StackCard({ i, n, progress, children }: { i: number; n: number; progress: MotionValue<number>; children: ReactNode }) {
  const reduce = useReducedMotion();
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  // Dim cards behind with brightness, not opacity, so they stay solid and don't show through each other.
  const filter = useTransform(progress, [i / n, Math.min((i + 1) / n, 1)], ["brightness(1)", i === n - 1 ? "brightness(1)" : "brightness(0.45)"]);
  return (
    <div className="stack-slot" style={{ top: `calc(110px + ${i * 26}px)` }}>
      <motion.div style={reduce ? undefined : { scale, filter }} className="stack-card">{children}</motion.div>
    </div>
  );
}

/* ---------- Ask Raji: preset questions, answers stream in ---------- */
type Msg = { who: "u" | "a"; text: string; typing?: boolean };
export function AskRaji() {
  const reduce = useReducedMotion();
  const [msgs, setMsgs] = useState<Msg[]>([{ who: "a", text: "Hi, I'm Raji. Pick a question below and I'll answer it the way I would in an interview." }]);
  const [used, setUsed] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);

  const ask = (i: number) => {
    if (busy) return;
    const [q, a] = QA[i];
    setUsed(u => [...u, i]);
    setMsgs(m => [...m, { who: "u", text: q }, { who: "a", text: "", typing: true }]);
    if (reduce) { setMsgs(m => [...m.slice(0, -1), { who: "a", text: a }]); return; }
    setBusy(true);
    const words = a.split(" ");
    let n = 0;
    setTimeout(function stream() {
      n += 2;
      setMsgs(m => [...m.slice(0, -1), { who: "a", text: words.slice(0, n).join(" ") }]);
      if (n < words.length) setTimeout(stream, 45); else setBusy(false);
    }, 700);
  };

  return (
    <div className="chat panel">
      <div className="chat-head"><span className="badge sm">RG</span><div><b>Ask Raji</b><small>Preset answers · no AI calls</small></div></div>
      <div className="msgs" aria-live="polite">
        <AnimatePresence initial={false}>
          {msgs.map((m, i) => (
            <motion.div key={i} className={`m ${m.who}`} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.35 }}>
              {m.typing ? <span className="dots"><i /><i /><i /></span> : <Rich text={m.text} />}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="sugg">
        {QA.map(([q], i) => <button key={i} type="button" disabled={used.includes(i) || busy} onClick={() => ask(i)}>{q}</button>)}
      </div>
    </div>
  );
}
