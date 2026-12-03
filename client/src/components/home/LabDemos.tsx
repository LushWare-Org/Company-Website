import type { DeepTechSlug } from "@/data/deepTech";

// Small animated, illustrative SVG scenes, one per Deep Tech discipline. Pure SVG + CSS
// (classes in home.css); no data, no claims. `c` is the service's bright accent colour.

type Demo = (props: { c: string }) => React.ReactElement;

// Background grid, drawn well past the viewBox: scenes are fitted whole ("meet"), and the
// grid fills whatever extra room the tile has.
const GRID = (w: number, h: number, step = 20) => {
  const pad = 400;
  const xs = Array.from({ length: Math.floor((w + 2 * pad) / step) + 1 }, (_, i) => i * step - pad);
  const ys = Array.from({ length: Math.floor((h + 2 * pad) / step) + 1 }, (_, i) => i * step - pad);
  return (
    <g stroke="#ffffff" strokeOpacity="0.05">
      {xs.map((x) => (
        <line key={`v${x}`} x1={x} y1={-pad} x2={x} y2={h + pad} />
      ))}
      {ys.map((y) => (
        <line key={`h${y}`} x1={-pad} y1={y} x2={w + pad} y2={y} />
      ))}
    </g>
  );
};

/** Inspection line: a scan passes over parts and boxes appear with confidences. */
const Vision: Demo = ({ c }) => {
  const parts = [70, 200, 330, 460];
  const SCAN = 5;
  return (
    <svg viewBox="0 0 560 260" className="lw-demo w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {GRID(560, 260)}
      <line x1="-400" y1="206" x2="960" y2="206" stroke="#334155" strokeWidth="2" />
      <line x1="-400" y1="214" x2="960" y2="214" stroke="#1e293b" strokeWidth="6" />
      {parts.map((x, i) => (
        <g key={x}>
          <rect x={x - 38} y={150} width={76} height={54} rx={8} fill="#1e293b" stroke="#475569" />
          <circle cx={x} cy={177} r={11} fill="#0f172a" stroke="#64748b" />
          {i === 2 && <path d={`M${x + 14} 156 l6 10 -5 6 7 12`} stroke="#f59e0b" strokeWidth="2" fill="none" />}
          <g className="lw-a-box" style={{ animationDelay: `${(x / 560) * SCAN - 0.9}s` }}>
            <rect x={x - 46} y={142} width={92} height={70} fill="none" stroke={i === 2 ? "#f59e0b" : c} strokeWidth="1.5" />
            <rect x={x - 46} y={124} width={i === 2 ? 84 : 66} height={16} fill={i === 2 ? "#f59e0b" : c} />
            <text x={x - 41} y={136} fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#020617">
              {i === 2 ? "defect 0.91" : `ok 0.9${8 - i}`}
            </text>
          </g>
        </g>
      ))}
      <g className="lw-a-scan">
        <defs>
          <linearGradient id="lw-scan-g" x1="0" x2="1">
            <stop offset="0" stopColor={c} stopOpacity="0" />
            <stop offset="1" stopColor={c} stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <rect x={-60} y={30} width={60} height={200} fill="url(#lw-scan-g)" />
        <rect x={-1} y={30} width={2} height={200} fill={c} />
      </g>
      <text x="24" y="44" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#64748b">cam_01 · 60 fps · inference</text>
    </svg>
  );
};

/** Building twin: iso wireframe with live sensor nodes streaming to a panel. */
const Twin: Demo = ({ c }) => {
  const nodes = [
    [110, 128],
    [190, 118],
    [150, 176],
    [205, 170],
  ];
  return (
    <svg viewBox="0 0 300 260" className="lw-demo w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {GRID(300, 260)}
      <g fill="none" stroke={c} strokeOpacity="0.85" strokeWidth="1.2">
        <path d="M150 50 L230 90 L150 130 L70 90 Z" fill={c} fillOpacity="0.06" />
        <path d="M70 90 V200 L150 240 V130 M230 90 V200 L150 240" />
        {[0, 1, 2].map((f) => (
          <path key={f} d={`M70 ${120 + f * 27} L150 ${160 + f * 27} L230 ${120 + f * 27}`} strokeOpacity="0.35" />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={5} fill={c} className="lw-a-pulse" style={{ animationDelay: `${i * 0.6}s` }} />
          <circle cx={x} cy={y} r={3} fill={c} />
          <path d={`M${x} ${y} Q ${x + 40} ${y - 70} 262 34`} fill="none" stroke={c} strokeOpacity="0.5" className="lw-a-flow" />
        </g>
      ))}
      <rect x="236" y="14" width="54" height="40" fill="#0f172a" stroke={c} strokeOpacity="0.6" />
      {[0, 1, 2, 3].map((b) => (
        <rect key={b} x={244 + b * 11} y={44 - (b * 5 + 8)} width="7" height={b * 5 + 8} fill={c} className="lw-a-blink" style={{ animationDelay: `${b * 0.3}s` }} />
      ))}
    </svg>
  );
};

/** Multimodal: text, image and audio flow into one model and an answer is written. */
const Multimodal: Demo = ({ c }) => (
  <svg viewBox="0 0 300 260" className="lw-demo w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
    {GRID(300, 260)}
    {/* inputs */}
    <g stroke="#94a3b8" fill="none" strokeWidth="1.4">
      <rect x="22" y="36" width="40" height="44" rx="3" />
      <path d="M30 48h24M30 56h24M30 64h16" />
      <rect x="22" y="108" width="40" height="44" rx="3" />
      <path d="M26 146l12-14 9 9 6-6 9 11" />
      <circle cx="51" cy="120" r="4" />
      <path d="M22 202h4l4-12 6 24 6-30 6 30 5-18 4 6h5" />
    </g>
    {[58, 130, 202].map((y) => (
      <path key={y} d={`M68 ${y} C 100 ${y}, 100 130, 128 130`} fill="none" stroke={c} strokeOpacity="0.7" className="lw-a-flow" />
    ))}
    <circle cx="150" cy="130" r="22" fill={c} fillOpacity="0.12" stroke={c} />
    <circle cx="150" cy="130" r="31" fill="none" stroke={c} strokeDasharray="3 6" className="lw-a-spin" />
    <text x="150" y="134" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill={c}>model</text>
    <path d="M181 130 H200" stroke={c} className="lw-a-flow" />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect
        key={i}
        x="206"
        y={96 + i * 15}
        width={[76, 64, 72, 50, 30][i]}
        height="6"
        rx="3"
        fill={i === 0 ? c : "#cbd5e1"}
        fillOpacity={i === 0 ? 0.9 : 0.55}
        className="lw-a-grow"
        style={{ animationDelay: `${i * 0.35}s` }}
      />
    ))}
  </svg>
);

/** Potential flow around an airfoil: streamlines bend around the section. */
const Scientific: Demo = ({ c }) => {
  const lines = [-4, -3, -2, -1, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 300 260" className="lw-demo w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {GRID(300, 260)}
      <defs>
        <linearGradient id="lw-foil" x1="0" x2="1">
          <stop offset="0" stopColor="#ef4444" />
          <stop offset="0.35" stopColor="#f59e0b" />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      </defs>
      {lines.map((k) => {
        const y = 130 + k * 22;
        const b = (Math.sign(k) * 26) / Math.abs(k) ** 0.8;
        return (
          <path
            key={k}
            d={`M-300 ${y} H0 C 70 ${y}, 90 ${y + b}, 150 ${y + b} S 230 ${y + b * 0.3}, 300 ${y} H600`}
            fill="none"
            stroke={c}
            strokeOpacity={0.25 + 0.6 / Math.abs(k)}
            strokeWidth="1.3"
            className="lw-a-flow"
            style={{ animationDuration: `${2.2 + Math.abs(k) * 0.4}s` }}
          />
        );
      })}
      <path d="M92 132 C 108 110, 170 108, 222 128 C 172 138, 116 144, 92 132 Z" fill="url(#lw-foil)" opacity="0.95" />
      <text x="14" y="248" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#64748b">α = 8° · Re 1e6</text>
    </svg>
  );
};

/** Edge AI: a vibration signal streams past a threshold; spikes get flagged on-device. */
const Edge: Demo = ({ c }) => {
  const pts: string[] = [];
  for (let x = -400; x <= 920; x += 4) {
    const m = ((x % 200) + 200) % 200;
    const spike = Math.max(0, 1 - Math.abs(m - 130) / 10) * 70;
    const y = 150 + 14 * Math.sin((2 * Math.PI * x) / 50) + 7 * Math.sin((2 * Math.PI * x) / 25) - spike;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 300 260" className="lw-demo w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {GRID(300, 260)}
      <line x1="-400" y1="104" x2="700" y2="104" stroke="#f59e0b" strokeDasharray="4 4" strokeOpacity="0.8" />
      <text x="232" y="98" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#f59e0b">threshold</text>
      <g className="lw-a-wave">
        <polyline points={pts.join(" ")} fill="none" stroke={c} strokeWidth="1.6" />
      </g>
      <rect x="20" y="196" width="112" height="44" fill="#0f172a" stroke={c} strokeOpacity="0.6" />
      <rect x="30" y="206" width="24" height="24" fill="none" stroke={c} />
      <path d="M34 202v4M42 202v4M50 202v4M34 230v4M42 230v4M50 230v4" stroke={c} />
      <text x="62" y="216" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#cbd5e1">edge npu</text>
      <text x="62" y="230" fontSize="9" fontFamily="JetBrains Mono, monospace" fill={c}>
        <tspan className="lw-a-blink">● </tspan>4 ms
      </text>
    </svg>
  );
};

/** Robot path planning: an A*-style plan around obstacles with a rotating LiDAR sweep. */
const Robotics: Demo = ({ c }) => {
  const pts = [[40, 214], [140, 214], [140, 124], [300, 124], [300, 60], [420, 60], [420, 184], [520, 184]];
  const route = "M" + pts.map((p) => p.join(" ")).join(" L");
  // Keyframes at each waypoint, timed by distance travelled.
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let acc = 0;
  const frames = pts
    .map((p, i) => {
      if (i) acc += seg[i - 1];
      return `${((acc / total) * 92).toFixed(1)}%{transform:translate(${p[0]}px,${p[1]}px)}`;
    })
    .join("");
  const obstacles = [
    [70, 120, 50, 64],
    [170, 160, 100, 70],
    [190, 30, 80, 66],
    [330, 90, 60, 120],
    [450, 40, 70, 110],
  ];
  return (
    <svg viewBox="0 0 560 260" className="lw-demo w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {GRID(560, 260)}
      {obstacles.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill="#1e293b" stroke="#334155" />
      ))}
      <path d={route} fill="none" stroke={c} strokeOpacity="0.35" strokeWidth="2" />
      <path d={route} fill="none" stroke={c} strokeWidth="2" className="lw-a-flow" />
      <circle cx="40" cy="214" r="5" fill="none" stroke="#94a3b8" />
      <circle cx="520" cy="184" r="6" fill={c} />
      <circle cx="520" cy="184" r="6" fill={c} className="lw-a-pulse" />
      <style>{`@keyframes lw-robot{${frames}100%{transform:translate(520px,184px)}} .lw-robot{animation:lw-robot 9s linear infinite;transform:translate(40px,214px);transform-box:view-box}`}</style>
      <g className="lw-robot">
        <g className="lw-a-spin" style={{ animationDuration: "2s" }}>
          {/* Invisible circle centres the group's box on the robot, so it spins around it. */}
          <circle r="74" fill="none" />
          <path d="M0 0 L70 -22 A74 74 0 0 1 70 22 Z" fill={c} fillOpacity="0.16" />
        </g>
        <rect x="-11" y="-8" width="22" height="16" rx="4" fill="#0f172a" stroke={c} strokeWidth="1.5" />
        <circle cx="5" cy="0" r="2.5" fill={c} />
      </g>
      <text x="24" y="44" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#64748b">plan · A* · replanning</text>
    </svg>
  );
};

const DEMOS: Record<DeepTechSlug, Demo> = {
  "computer-vision-visual-intelligence": Vision,
  "digital-twins-simulation-engineering": Twin,
  "advanced-nlp-multimodal-ai": Multimodal,
  "scientific-ai-computational-engineering": Scientific,
  "iot-edge-ai-intelligent-sensor-systems": Edge,
  "intelligent-robotics-autonomous-systems": Robotics,
};

/** The animated scene for one Deep Tech discipline. */
export default function LabDemo({ slug, c }: { slug: DeepTechSlug; c: string }) {
  const Demo = DEMOS[slug];
  return <Demo c={c} />;
}
