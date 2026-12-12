// Opening loader: pure SVG + CSS (styles in globals.css under "Boot loader"), so it shows
// before any JavaScript runs. The script in layout.tsx sets <html data-boot="on|done">,
// which shows it and later fades it out. No text: a fund-utilisation ring fills, budget
// and actual bars rise, a leaf sprouts for sustainability, and project milestones light up.
const BARS = [
  { x: 33, h: 20, cls: "b" },
  { x: 45, h: 30, cls: "a" },
  { x: 57, h: 25, cls: "b" },
  { x: 69, h: 38, cls: "a" },
];

export default function BootLoader() {
  return (
    <div className="boot" role="status" aria-label="Loading portfolio">
      <div className="boot-stage" aria-hidden="true">
        <svg className="boot-svg" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="boot-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#2dd4bf" />
              <stop offset=".5" stopColor="#60a5fa" />
              <stop offset="1" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          <circle className="boot-track" cx="60" cy="60" r="52" />
          <circle className="boot-ring" cx="60" cy="60" r="52" pathLength={100} />
          <circle className="boot-orbit" cx="60" cy="60" r="44" pathLength={100} />
          {BARS.map((b, i) => (
            <rect key={b.x} className={`boot-bar ${b.cls}`} x={b.x} y={84 - b.h} width="9" height={b.h} rx="2"
              style={{ animationDelay: `${i * 0.14}s` }} />
          ))}
          <line className="boot-base" x1="28" y1="85" x2="92" y2="85" />
          <g className="boot-leaf">
            <path className="stem" d="M73.5 46 C73.5 40 74 36 76 32" />
            <path className="leaf" d="M76 32 C78 24 86 21 92 22 C91 29 86 35 76 32 Z" />
            <path className="leaf l2" d="M74 38 C70 33 64 32 60 34 C63 39 69 41 74 38 Z" />
          </g>
        </svg>
        <div className="boot-steps"><i /><i /><i /><i /></div>
      </div>
    </div>
  );
}
