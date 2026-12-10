"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SKILL_GRAPH, ACHIEVEMENTS } from "@/lib/content";
import ParticleField, { type Target } from "./ParticleField";

const VW = 520, VH = 490;
const C = { x: 260, y: 245 };   // hub
const HUB_R = 112;              // hub → cluster distance
const LEAF_R = 92;              // cluster → skill distance
const ANGLES = [-90, 30, 150];  // cluster directions
const SPREAD = [-66, -22, 22, 66];
const R_CORE = 36, R_HUB = 36, R_LEAF = 6;
const CROSS = 99;               // group id for links between clusters

const rad = (d: number) => (d * Math.PI) / 180;
const at = (o: { x: number; y: number }, r: number, deg: number) => ({ x: o.x + r * Math.cos(rad(deg)), y: o.y + r * Math.sin(rad(deg)) });

/** Particle targets along a line, trimmed so they stop at each end's circle. */
function along(a: { x: number; y: number }, ra: number, b: { x: number; y: number }, rb: number, color: string, group: number, gap = 6): Target[] {
  const len = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / len, uy = (b.y - a.y) / len, out: Target[] = [];
  for (let d = ra + 4; d <= len - rb - 4; d += gap) out.push({ x: a.x + ux * d, y: a.y + uy * d, color, group });
  return out;
}
/** Particle targets around a circle outline. */
function ring(o: { x: number; y: number }, r: number, color: string, group: number, n: number): Target[] {
  return Array.from({ length: n }, (_, i) => ({ ...at(o, r, (360 / n) * i), color, group }));
}

/**
 * Skills as a neural network built from particles (the same effect as the
 * original RG monogram): particles fly in, settle into the hub, clusters and
 * links, drift gently and scatter from the mouse. Labels fade in once it forms.
 */
export default function SkillNetwork() {
  const reduce = useReducedMotion();
  const [focus, setFocus] = useState<number | null>(null);
  const focusRef = useRef<number | null>(null);
  const [ach, setAch] = useState(0);

  useEffect(() => { focusRef.current = focus; }, [focus]);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setAch(a => (a + 1) % ACHIEVEMENTS.length), 3200);
    return () => clearInterval(id);
  }, [reduce]);

  const g = useMemo(() => SKILL_GRAPH.map((cl, i) => {
    const hub = at(C, HUB_R, ANGLES[i]);
    const leaves = cl.skills.map((s, k) => {
      const deg = ANGLES[i] + SPREAD[k];
      const p = at(hub, LEAF_R, deg);
      const cos = Math.cos(rad(deg)), sin = Math.sin(rad(deg));
      return { s, ...p, anchor: cos > 0.35 ? "start" : cos < -0.35 ? "end" : "middle", dy: sin > 0.3 ? 22 : sin < -0.3 ? -13 : 4, dx: cos > 0.35 ? 12 : cos < -0.35 ? -12 : 0 };
    });
    return { ...cl, hub, leaves };
  }), []);

  const targets = useMemo(() => {
    const t: Target[] = ring(C, R_CORE, "#2dd4bf", -1, 40);
    g.forEach((cl, i) => {
      t.push(...along(C, R_CORE, cl.hub, R_HUB, cl.color, i));
      t.push(...ring(cl.hub, R_HUB, cl.color, i, 38));
      cl.leaves.forEach(l => {
        t.push(...along(cl.hub, R_HUB, l, R_LEAF, cl.color, i));
        t.push(...ring(l, R_LEAF, cl.color, i, 8));
      });
      const nx = g[(i + 1) % g.length];
      t.push(...along(cl.leaves[3], R_LEAF, nx.leaves[0], R_LEAF, "#60a5fa", CROSS, 8));
    });
    return t;
  }, [g]);

  const dim = (i: number) => (focus === null || focus === i ? 1 : 0.18);
  const fade = (d: number) => (reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.6, delay: d } });

  return (
    <div className="skillnet">
      <div className="sn-stage">
      <ParticleField targets={targets} viewW={VW} viewH={VH} focus={focusRef} />
      <svg viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label={`Skills: ${SKILL_GRAPH.map(c => `${c.name}: ${c.skills.join(", ")}`).join("; ")}`}>
        {g.map((cl, i) => (
          <g key={cl.name} style={{ opacity: dim(i), transition: "opacity .35s" }}>
            {!reduce && (
              <>
                <circle r="3" fill={cl.color} className="sn-pulse">
                  <animateMotion dur={`${2.4 + i * 0.5}s`} repeatCount="indefinite" begin={`${2.2 + i * 0.4}s`} path={`M${C.x},${C.y} L${cl.hub.x},${cl.hub.y}`} />
                </circle>
                {cl.leaves.map((l, k) => (
                  <circle key={l.s} r="2.4" fill={cl.color} className="sn-pulse">
                    <animateMotion dur={`${1.8 + ((k + i) % 3) * 0.6}s`} repeatCount="indefinite" begin={`${2.6 + k * 0.5 + i * 0.3}s`} path={`M${cl.hub.x},${cl.hub.y} L${l.x},${l.y}`} />
                  </circle>
                ))}
              </>
            )}
            {cl.leaves.map((l, k) => (
              <motion.text key={l.s} x={l.x + l.dx} y={l.y + l.dy} textAnchor={l.anchor as "start"} className="sn-label" {...fade(1.5 + i * 0.12 + k * 0.05)}>{l.s}</motion.text>
            ))}
            <g className="sn-cluster" onMouseEnter={() => setFocus(i)} onMouseLeave={() => setFocus(null)}>
              <motion.circle cx={cl.hub.x} cy={cl.hub.y} r={R_HUB - 3} fill="#050b18" style={{ filter: `drop-shadow(0 0 12px ${cl.color})` }} {...fade(1.2 + i * 0.12)} />
              <motion.text x={cl.hub.x} y={cl.hub.y + 4} textAnchor="middle" className="sn-hub-label" fill={cl.color} {...fade(1.3 + i * 0.12)}>{cl.name}</motion.text>
            </g>
          </g>
        ))}
        <motion.g {...fade(1)}>
          <circle cx={C.x} cy={C.y} r={R_CORE - 3} className="sn-core" />
          {!reduce && <circle cx={C.x} cy={C.y} r={R_CORE} className="sn-ring" />}
          <text x={C.x} y={C.y - 2} textAnchor="middle" className="sn-core-n">20</text>
          <text x={C.x} y={C.y + 14} textAnchor="middle" className="sn-core-l">years</text>
        </motion.g>
      </svg>
      </div>

      <div className="hud-l">
        <span className="ach-k">Achievement</span>
        <AnimatePresence mode="wait">
          <motion.span key={ach} className="ach" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
            {ACHIEVEMENTS[ach]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
