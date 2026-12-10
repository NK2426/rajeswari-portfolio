"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { NAV, TYPED, QA } from "@/lib/content";
import { TimelineRail } from "./Motion";

/** Renders **bold** markers as <b>. */
export function Rich({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}</>;
}

/* ---------- Nav: hides on scroll down, shows on scroll up, highlights the current section ---------- */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 20);
      setHidden(y > 400 && y > last);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach(n => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);
  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${hidden ? " hide" : ""}`}>
      <a className="logo" href="#top">raji<b>.</b>insight</a>
      <nav>
        {NAV.map(n => (
          <a key={n.id} href={`#${n.id}`} className={active === n.id ? "active" : ""}>
            {active === n.id && <motion.span layoutId="pill" className="pill-bg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            {n.label}
          </a>
        ))}
      </nav>
      <a className="cta" href="#contact">Contact</a>
    </header>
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
    t = setTimeout(tick, 1200);
    return () => clearTimeout(t);
  }, [reduce]);
  return <p className="typed" aria-label={TYPED[1]}>{text}<span className="caret">▋</span></p>;
}

/* ---------- Experience timeline with a scroll-linked rail ---------- */
export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return <div className="timeline" ref={ref}><TimelineRail target={ref} />{children}</div>;
}

/* ---------- Ask Raji: preset questions, answers stream in word by word ---------- */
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

/* ---------- Back to top ---------- */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(scrollY > 900);
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button className="to-top" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}>↑</motion.button>
      )}
    </AnimatePresence>
  );
}
