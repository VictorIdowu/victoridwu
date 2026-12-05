"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { interests } from "../data/profile";

// The hero's right-hand side: a loose desk of little live cards.
// Tech (an editor typing), music (a record) and business (a growth curve).

const ease = [0.22, 1, 0.36, 1];

/* ---------------------------------- shell ---------------------------------- */

function Card({ depth = 1, delay = 0, float = 6, className = "", mx, my, children }) {
  const reduce = useReducedMotion();
  const x = useSpring(useTransform(mx, (v) => v * depth * 26), { stiffness: 120, damping: 18 });
  const y = useSpring(useTransform(my, (v) => v * depth * 20), { stiffness: 120, damping: 18 });
  return (
    <motion.div
      style={reduce ? undefined : { x, y }}
      initial={reduce ? false : { opacity: 0, scale: 0.9, filter: "blur(8px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.9, ease, delay }}
      className={className}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -float, 0] }}
        transition={{ duration: 5 + depth * 1.3, repeat: Infinity, ease: "easeInOut", delay: delay * 2 }}
        className="h-full rounded-2xl border border-line bg-surface/80 p-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md transition-colors duration-300 hover:border-line-strong"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const Label = ({ children, dot = "bg-accent" }) => (
  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
    <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
    {children}
  </p>
);

/* ---------------------------------- tech ---------------------------------- */

const CODE = [
  [["kw", "const "], ["id", "victor"], ["p", " = {"]],
  [["k", "  builds"], ["p", ": "], ["s", '"web apps & APIs"'], ["p", ","]],
  [["k", "  wears"], ["p", ": "], ["s", '"clean fits"'], ["p", ","]],
  [["k", "  reads"], ["p", ": "], ["s", '"a chapter a day"'], ["p", ","]],
  [["k", "  plays"], ["p", ": "], ["s", '"afrobeats, loud"'], ["p", ","]],
  [["k", "  thinks"], ["p", ": "], ["s", '"like a founder"'], ["p", ","]],
  [["p", "};"]],
];
const TONE = { kw: "text-[#c58bf2]", id: "text-[#7aa2ff]", k: "text-fg/80", s: "text-accent", p: "text-faint" };
const TOTAL = CODE.flat().reduce((n, [, t]) => n + t.length, 0);

function Editor() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? TOTAL : 0);
  useEffect(() => {
    if (reduce) return;
    // type it out, hold, wipe, type again
    let i = 0;
    let id;
    const step = () => {
      if (i >= TOTAL) {
        i = 0;
        setN(0);
        id = setTimeout(step, 700);
        return;
      }
      i += 1;
      setN(i);
      id = setTimeout(step, i >= TOTAL ? 4500 : 22 + Math.random() * 40);
    };
    id = setTimeout(step, 900);
    return () => clearTimeout(id);
  }, [reduce]);

  let before = 0;
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </span>
        <span className="font-mono text-[10px] text-faint">victor.ts</span>
      </div>
      <pre className="min-h-[9.5rem] font-mono text-[11.5px] leading-[1.6] sm:text-xs" aria-label="const victor: builds web apps and APIs, wears clean fits, reads a chapter a day, plays afrobeats loud, thinks like a founder">
        {CODE.map((line, li) => {
          const len = line.reduce((m, [, t]) => m + t.length, 0);
          const start = before;
          before += len;
          let left = Math.max(0, n - start);
          const parts = [];
          for (const [tone, text] of line) {
            if (left <= 0) break;
            parts.push(
              <span key={parts.length} className={TONE[tone]}>
                {text.slice(0, left)}
              </span>,
            );
            left -= text.length;
          }
          // the caret sits on the line being typed (or the first line while empty, the last when done)
          const caret = (n > start && n <= start + len) || (n === 0 && li === 0);
          return (
            <div key={li} aria-hidden className="whitespace-pre">
              <span className="mr-3 inline-block w-3 select-none text-right text-faint/60">{li + 1}</span>
              {parts}
              {caret && <span className="caret text-accent" />}
            </div>
          );
        })}
      </pre>
    </div>
  );
}

/* ---------------------------------- music ---------------------------------- */

function Record() {
  const [playing, setPlaying] = useState(true);
  const [track, setTrack] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setTrack((i) => (i + 1) % interests.playlist.length), 5200);
    return () => clearInterval(t);
  }, [playing]);
  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause the record" : "Play the record"}
        className="group relative h-20 w-20 shrink-0"
      >
        <svg viewBox="0 0 100 100" className={`spin-slow h-full w-full ${playing ? "" : "paused"}`} aria-hidden>
          <circle cx="50" cy="50" r="49" fill="#0b0b0c" />
          {[44, 39, 34, 29].map((r) => (
            <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#1f1f23" strokeWidth="1" />
          ))}
          <path d="M50 8 A42 42 0 0 1 86 30" stroke="rgba(255,255,255,0.12)" strokeWidth="3" fill="none" />
          <circle cx="50" cy="50" r="17" fill="#ef5a24" />
          <circle cx="50" cy="50" r="17" fill="none" stroke="#ffd23a" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="50" cy="50" r="2.5" fill="#0b0b0c" />
        </svg>
        <span className="absolute inset-0 grid place-items-center rounded-full bg-ink/60 text-sm text-fg opacity-0 transition-opacity group-hover:opacity-100">
          {playing ? "❚❚" : "▶"}
        </span>
      </button>
      <div className="min-w-0">
        <Label dot="bg-[#ef5a24]">{playing ? "Now playing" : "Paused"}</Label>
        <motion.p key={track} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 truncate text-sm font-medium">
          {interests.playlist[track]}
        </motion.p>
        <div className={`eq mt-2 flex h-4 items-end gap-[3px] text-accent ${playing ? "" : "paused"}`} aria-hidden>
          {[0.1, 0.5, 0.25, 0.7, 0.4, 0.15, 0.6].map((d, i) => (
            <span key={i} className="h-full" style={{ animationDelay: `-${d}s`, animationDuration: `${0.7 + (i % 3) * 0.2}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- business ---------------------------------- */

function Growth() {
  const reduce = useReducedMotion();
  return (
    <div>
      <Label dot="bg-[#7aa2ff]">Build → learn → grow</Label>
      <svg viewBox="0 0 160 64" className="mt-3 h-16 w-full" aria-hidden>
        <defs>
          <linearGradient id="growth-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#86e39a" stopOpacity="0.35" />
            <stop offset="1" stopColor="#86e39a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[16, 32, 48].map((y) => (
          <line key={y} x1="0" x2="160" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />
        ))}
        <motion.path
          d="M2 58 C 30 56, 40 48, 60 44 S 92 40, 108 26 S 140 10, 158 4 L158 64 L2 64 Z"
          fill="url(#growth-fill)"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
        />
        <motion.path
          d="M2 58 C 30 56, 40 48, 60 44 S 92 40, 108 26 S 140 10, 158 4"
          fill="none"
          stroke="#86e39a"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease, delay: 0.8 }}
        />
        <motion.circle
          cx="158"
          cy="4"
          r="3.5"
          fill="#86e39a"
          initial={reduce ? false : { scale: 0 }}
          animate={reduce ? undefined : { scale: [0, 1.4, 1] }}
          transition={{ delay: 2.6, duration: 0.6 }}
        />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[9px] uppercase tracking-wider text-faint">
        <span>Idea</span>
        <span>MVP</span>
        <span>Scale</span>
      </div>
    </div>
  );
}

/* ---------------------------------- the desk ---------------------------------- */

export default function HeroCollage() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };
  const shared = useMemo(() => ({ mx, my }), [mx, my]);

  return (
    <div onPointerMove={onMove} onPointerLeave={onLeave} className="relative grid grid-cols-2 gap-3 lg:block lg:h-[560px]">
      {/* soft light behind the desk */}
      <div aria-hidden className="pointer-events-none absolute inset-[8%] -z-10 hidden rounded-full bg-accent/10 blur-3xl lg:block" />

      <Card {...shared} depth={0.6} delay={0.15} className="col-span-2 lg:absolute lg:left-0 lg:top-[6%] lg:w-[64%]">
        <Editor />
      </Card>
      <Card {...shared} depth={1.5} delay={0.35} float={9} className="col-span-2 sm:col-span-1 lg:absolute lg:right-0 lg:top-[44%] lg:w-[50%]">
        <Record />
      </Card>
      <Card {...shared} depth={0.9} delay={0.55} className="col-span-2 sm:col-span-1 lg:absolute lg:bottom-[2%] lg:left-[6%] lg:w-[46%]">
        <Growth />
      </Card>

      {/* little badges */}
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute right-[4%] top-[12%] hidden rounded-full border border-line bg-ink/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted backdrop-blur lg:block"
      >
        <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent align-middle" />
        status: shipping
      </motion.span>
    </div>
  );
}
