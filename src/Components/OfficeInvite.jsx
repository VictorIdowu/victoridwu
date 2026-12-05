"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import { phaseAt } from "./office/phase";

// Home-page invitation to /office. The little window shows the sky the office has right now.
const SKY = {
  morning: { bg: "linear-gradient(180deg,#6fa6e0,#ffd6a6)", orb: "#ffcf96", line: "The sun's coming up over the east windows." },
  afternoon: { bg: "linear-gradient(180deg,#2f7fd8,#bfe2ff)", orb: "#fff6e6", line: "Bright and busy. Every screen is running." },
  evening: { bg: "linear-gradient(180deg,#29295e,#ff8a5c)", orb: "#ff8a4a", line: "Golden hour through the glass. The moon is rising." },
  night: { bg: "linear-gradient(180deg,#03050d,#16224a)", orb: "#f3efe4", line: "The city's lit up and the moon is full." },
};

const OfficeInvite = () => {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState("night");
  useEffect(() => setPhase(phaseAt()), []);
  const sky = SKY[phase];
  const night = phase === "night" || phase === "evening";

  return (
    <section className="page py-16 sm:py-24">
      <Reveal className="group relative grid overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10 p-8 sm:p-12">
          <p className="eyebrow">
            The office
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-5xl">
            <SplitWords text="Don't scroll." onView />{" "}
            <SplitWords text="Walk in." onView delay={0.25} className="text-muted" />
          </h2>
          <p className="mt-5 max-w-md text-muted">
            An open studio above the city, with a waterfall, a library, a listening corner and a moon view.
            Every project presents itself on a screen. It follows your clock: {sky.line.toLowerCase()}
          </p>
          <Link href="/office" className="btn-primary group/btn mt-8">
            Walk into the office
            <span aria-hidden className="transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
          </Link>
        </div>

        {/* the view from the office window, right now */}
        <div className="relative min-h-[260px] overflow-hidden" style={{ background: sky.bg }}>
          {night &&
            Array.from({ length: 28 }, (_, i) => (
              <span
                key={i}
                className="absolute h-[2px] w-[2px] animate-pulse rounded-full bg-white"
                style={{ left: `${(i * 37) % 100}%`, top: `${(i * 23) % 55}%`, animationDelay: `${(i % 7) * 0.4}s`, opacity: phase === "night" ? 0.9 : 0.4 }}
              />
            ))}
          <motion.div
            className="absolute right-[18%] top-[16%] h-20 w-20 rounded-full"
            style={{ background: sky.orb, boxShadow: `0 0 60px 20px ${sky.orb}66` }}
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            {phase === "night" && (
              <>
                <span className="absolute left-[22%] top-[30%] h-3 w-3 rounded-full bg-black/10" />
                <span className="absolute left-[55%] top-[55%] h-5 w-5 rounded-full bg-black/10" />
                <span className="absolute left-[40%] top-[18%] h-2 w-2 rounded-full bg-black/10" />
              </>
            )}
          </motion.div>
          {/* skyline */}
          <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-1/2 w-full" aria-hidden>
            <path
              d="M0 120 V70 h20 V40 h18 v30 h14 V55 h22 V20 h16 v50 h12 V60 h20 V35 h24 v35 h10 V50 h18 V10 h14 v60 h16 V45 h20 v25 h12 V30 h22 v40 h18 V58 h16 V25 h14 v45 h20 V48 h18 v72 Z"
              fill={night ? "#0b1020" : "#3b4352"}
              opacity={night ? 1 : 0.55}
            />
            {night &&
              Array.from({ length: 40 }, (_, i) => (
                <rect key={i} x={(i * 53) % 390} y={60 + ((i * 17) % 50)} width="3" height="2" fill="#ffd9a0" opacity={0.85} />
              ))}
          </svg>
          {/* window mullions */}
          <div className="absolute inset-0 grid grid-cols-3">
            <span className="border-r border-black/30" />
            <span className="border-r border-black/30" />
          </div>
          <span className="absolute bottom-3 right-4 rounded-full bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur">
            Right now · {phase}
          </span>
        </div>
      </Reveal>
    </section>
  );
};

export default OfficeInvite;
