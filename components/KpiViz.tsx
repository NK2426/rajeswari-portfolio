"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { useReady } from "@/lib/ready";

// Small animated graphics for the key-number tiles. The SVGs draw themselves (CSS in
// globals.css under "KPI tiles") once the tile is in view and the opening loader has gone.
export type VizKind = "timeline" | "bars" | "ledger" | "globe" | "ring";

function Art({ kind }: { kind: VizKind }) {
  switch (kind) {
    case "timeline": // 2005 -> today: three career stages along a line
      return (
        <svg viewBox="0 0 96 44">
          <line className="kv-track" x1="6" y1="26" x2="90" y2="26" />
          <line className="kv-draw" x1="6" y1="26" x2="90" y2="26" pathLength={1} />
          {[6, 40, 70].map((x, i) => <circle key={x} className="kv-pop" cx={x} cy="26" r="4" style={{ transitionDelay: `${0.3 + i * 0.35}s` }} />)}
          <circle className="kv-pop kv-now" cx="90" cy="26" r="5" style={{ transitionDelay: "1.35s" }} />
        </svg>
      );
    case "bars": // budgets rising, last bar on target
      return (
        <svg viewBox="0 0 96 44">
          {[14, 22, 18, 28, 36].map((h, i) => (
            <rect key={i} className={`kv-bar ${i === 4 ? "hot" : ""}`} x={8 + i * 17} y={40 - h} width="11" height={h} rx="2"
              style={{ transitionDelay: `${0.15 + i * 0.12}s` }} />
          ))}
          <line className="kv-target" x1="4" y1="6" x2="92" y2="6" />
        </svg>
      );
    case "ledger": // ledger lines reconciled one by one
      return (
        <svg viewBox="0 0 96 44">
          {[8, 21, 34].map((y, i) => (
            <g key={y} style={{ transitionDelay: `${0.2 + i * 0.3}s` }} className="kv-row">
              <line className="kv-line" x1="6" y1={y} x2="70" y2={y} pathLength={1} style={{ transitionDelay: `${0.2 + i * 0.3}s` }} />
              <path className="kv-tick" d={`M78 ${y} l4 4 l8 -8`} pathLength={1} style={{ transitionDelay: `${0.45 + i * 0.3}s` }} />
            </g>
          ))}
        </svg>
      );
    case "globe": // India, US and global nodes linked across a globe
      return (
        <svg viewBox="0 0 96 44">
          <circle className="kv-globe" cx="48" cy="22" r="19" />
          <ellipse className="kv-globe" cx="48" cy="22" rx="8" ry="19" />
          <line className="kv-globe" x1="29" y1="22" x2="67" y2="22" />
          <path className="kv-arc" d="M18 30 Q48 -6 78 30" pathLength={1} />
          <circle className="kv-pop" cx="18" cy="30" r="4" style={{ transitionDelay: ".2s" }} />
          <circle className="kv-pop" cx="78" cy="30" r="4" style={{ transitionDelay: ".9s" }} />
          <circle className="kv-pulse" r="2.6"><animateMotion dur="2.6s" repeatCount="indefinite" path="M18 30 Q48 -6 78 30" /></circle>
        </svg>
      );
    case "ring": // five functions as five segments of one ring, lighting up in turn
      return (
        <svg viewBox="0 0 96 44">
          <circle className="kv-track" cx="48" cy="22" r="17" />
          {[0, 1, 2, 3, 4].map(i => (
            <circle key={i} className={`kv-seg s${i}`} cx="48" cy="22" r="17" pathLength={100}
              style={{ strokeDashoffset: -i * 20, transitionDelay: `${0.2 + i * 0.22}s` }} />
          ))}
          <circle className="kv-pop kv-now" cx="48" cy="22" r="4" style={{ transitionDelay: "1.3s" }} />
        </svg>
      );
  }
}

export default function KpiViz({ kind }: { kind: VizKind }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const ready = useReady();
  return (
    <div ref={ref} className={`kv kv-${kind} ${inView && ready ? "on" : ""}`} aria-hidden="true">
      <Art kind={kind} />
    </div>
  );
}
