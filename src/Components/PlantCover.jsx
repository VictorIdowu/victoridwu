// Flat illustrated covers for projects without a screenshot.
// Each one is a single small plant/tree/goldfish scene with a gentle idle animation (see index.css).

const LEAF = "#5fb878";
const LEAF_DARK = "#3f8f58";
const LEAF_LIGHT = "#86e39a";
const POT = "#b8653f";
const POT_RIM = "#cf7a52";
const TRUNK = "#7a5136";
const FISH = "#f28b30";
const FISH_FIN = "#ffb066";

const Pot = ({ x = 160, y = 150, w = 44 }) => (
  <g>
    <path d={`M${x - w / 2} ${y} L${x + w / 2} ${y} L${x + w / 2 - 6} ${y + 38} L${x - w / 2 + 6} ${y + 38} Z`} fill={POT} />
    <rect x={x - w / 2 - 4} y={y - 6} width={w + 8} height={10} rx={2} fill={POT_RIM} />
  </g>
);

// A heart-ish leaf drawn pointing up from (0,0).
const leafPath = "M0 0 C -26 -8 -34 -40 0 -56 C 34 -40 26 -8 0 0 Z";

const Monstera = ({ bg }) => (
  <g>
    {[
      { x: 160, y: 146, r: -38, s: 1, d: "0s", c: LEAF_DARK },
      { x: 160, y: 146, r: 34, s: 0.95, d: "-1.2s", c: LEAF_DARK },
      { x: 160, y: 146, r: -8, s: 1.15, d: "-2.1s", c: LEAF },
      { x: 160, y: 146, r: 62, s: 0.75, d: "-0.6s", c: LEAF },
      { x: 160, y: 146, r: -66, s: 0.7, d: "-1.7s", c: LEAF },
    ].map((l, i) => (
      <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r})`}>
        <g className="anim-sway" style={{ animationDelay: l.d }}>
          <line x1="0" y1="0" x2="0" y2={-34 * l.s} stroke={LEAF_DARK} strokeWidth="2" />
          <g transform={`translate(0 ${-30 * l.s}) scale(${l.s})`}>
            <path d={leafPath} fill={l.c} />
            {/* Monstera splits */}
            <g stroke={bg} strokeWidth="2.2" strokeLinecap="round">
              <line x1="-6" y1="-18" x2="-22" y2="-24" />
              <line x1="6" y1="-22" x2="22" y2="-30" />
              <line x1="-6" y1="-34" x2="-20" y2="-42" />
            </g>
            <line x1="0" y1="-2" x2="0" y2="-50" stroke={LEAF_DARK} strokeWidth="1.2" />
          </g>
        </g>
      </g>
    ))}
    <Pot />
  </g>
);

const Tree = () => (
  <g>
    <rect x="0" y="178" width="320" height="22" fill="#000" opacity="0.18" />
    <path d="M150 180 L155 112 L165 112 L170 180 Z" fill={TRUNK} />
    <g stroke={TRUNK} strokeWidth="6" strokeLinecap="round" fill="none">
      <path d="M158 124 Q148 108 134 100" />
      <path d="M162 120 Q172 106 186 100" />
    </g>
    <g className="anim-sway-slow" style={{ transformOrigin: "160px 130px" }}>
      <circle cx="128" cy="92" r="30" fill={LEAF_DARK} />
      <circle cx="194" cy="90" r="32" fill={LEAF_DARK} />
      <circle cx="160" cy="62" r="38" fill={LEAF} />
      <circle cx="134" cy="72" r="24" fill={LEAF} />
      <circle cx="188" cy="70" r="26" fill={LEAF} />
      <circle cx="170" cy="48" r="14" fill={LEAF_LIGHT} opacity="0.7" />
    </g>
    {/* A single drifting leaf */}
    <g className="anim-fall" style={{ animationDelay: "-2s" }}>
      <ellipse cx="200" cy="110" rx="5" ry="2.5" fill={LEAF_LIGHT} />
    </g>
    <g fill={LEAF_DARK}>
      <path d="M96 180 l3 -9 l3 9 Z" />
      <path d="M226 180 l3 -7 l3 7 Z" />
      <path d="M232 180 l2 -10 l3 10 Z" />
    </g>
  </g>
);

const Fish = () => (
  <g>
    <g className="anim-tail" style={{ transformOrigin: "-14px 0px" }}>
      <path d="M-14 0 L-30 -11 Q-25 0 -30 11 Z" fill={FISH_FIN} />
    </g>
    <ellipse cx="0" cy="0" rx="17" ry="10" fill={FISH} />
    <path d="M-4 -9 Q2 -17 8 -9 Z" fill={FISH_FIN} />
    <path d="M-2 6 Q2 13 6 7 Z" fill={FISH_FIN} />
    <circle cx="9" cy="-2" r="2.2" fill="#1a1a1a" />
  </g>
);

const Goldfish = ({ hue }) => (
  <g>
    <defs>
      <clipPath id="bowl">
        <circle cx="160" cy="106" r="62" />
      </clipPath>
    </defs>
    <g clipPath="url(#bowl)">
      <rect x="90" y="66" width="140" height="110" fill={`hsl(${hue} 45% 30% / 0.55)`} />
      <rect x="90" y="66" width="140" height="3" fill={`hsl(${hue} 60% 70% / 0.5)`} />
      {/* Pebbles + weed */}
      <g fill="#c9b79c" opacity="0.8">
        <ellipse cx="132" cy="164" rx="9" ry="5" />
        <ellipse cx="150" cy="167" rx="7" ry="4" />
        <ellipse cx="176" cy="166" rx="10" ry="5" />
        <ellipse cx="195" cy="163" rx="6" ry="4" />
      </g>
      <g transform="translate(186 164)">
        <g className="anim-sway" style={{ animationDelay: "-1s" }}>
          <path d="M0 0 Q-8 -18 0 -34 Q8 -50 2 -62" stroke={LEAF} strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      </g>
      <g transform="translate(134 164)">
        <g className="anim-sway" style={{ animationDelay: "-2.4s" }}>
          <path d="M0 0 Q6 -14 0 -26 Q-6 -38 0 -44" stroke={LEAF_DARK} strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      </g>
      <g transform="translate(160 112)">
        <g className="anim-swim">
          <Fish />
        </g>
      </g>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          className="anim-bubble"
          style={{ animationDelay: `${i * -1.3}s` }}
          cx={176 + i * 5}
          cy="104"
          r={2 + (i % 2)}
          fill="none"
          stroke="#e8f4ff"
          strokeOpacity="0.7"
        />
      ))}
    </g>
    <circle cx="160" cy="106" r="62" fill="none" stroke="#e8f4ff" strokeOpacity="0.35" strokeWidth="2" />
    <rect x="124" y="42" width="72" height="5" rx="2.5" fill="#e8f4ff" opacity="0.3" />
    <path d="M118 74 Q112 90 116 106" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" fill="none" strokeLinecap="round" />
  </g>
);

const Seedling = () => (
  <g>
    <g transform="translate(160 146)">
      <line x1="0" y1="0" x2="0" y2="-62" stroke={LEAF_DARK} strokeWidth="3" strokeLinecap="round" />
      {[
        { y: -20, side: -1, s: 0.55, d: "0s" },
        { y: -34, side: 1, s: 0.65, d: "-0.8s" },
        { y: -48, side: -1, s: 0.7, d: "-1.6s" },
        { y: -60, side: 1, s: 0.6, d: "-2.2s" },
      ].map((l, i) => (
        <g key={i} transform={`translate(0 ${l.y}) rotate(${l.side * 62})`}>
          <g className="anim-sway" style={{ animationDelay: l.d }}>
            <path d={leafPath} transform={`scale(${l.s})`} fill={i % 2 ? LEAF : LEAF_LIGHT} />
          </g>
        </g>
      ))}
    </g>
    {/* Water drops */}
    {[0, 1].map((i) => (
      <path
        key={i}
        className="anim-drop"
        style={{ animationDelay: `${i * -1.6}s` }}
        d={`M${150 + i * 18} 24 q4 7 0 10 q-4 -3 0 -10 Z`}
        fill="#8fc7ff"
      />
    ))}
    <Pot />
  </g>
);

const scenes = { monstera: Monstera, tree: Tree, goldfish: Goldfish, seedling: Seedling };

const PlantCover = ({ name, hue = 150, motif = "monstera" }) => {
  const bg = `hsl(${hue} 22% 13%)`;
  const Scene = scenes[motif] ?? Monstera;

  return (
    <div className="relative h-full w-full" style={{ background: bg }}>
      <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" aria-hidden>
        <Scene bg={bg} hue={hue} />
      </svg>
      <span className="absolute bottom-3 left-4 font-mono text-[11px] uppercase tracking-[0.2em] text-fg/60">
        {name}
      </span>
    </div>
  );
};

export default PlantCover;
