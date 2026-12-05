"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import Scene from "./Scene";
import { input, player, resetInput } from "./input";
import { HALL, SPAWN, WATERFALL, screens } from "./layout";
import { LOOKS, PHASES, phaseAt } from "./timeOfDay";
import { startAmbience, stopAmbience } from "./audio";
import { hostOf } from "../../data/projects";

const SKY_CSS = {
  morning: "linear-gradient(180deg, #6fa6e0 0%, #ffd6a6 100%)",
  afternoon: "linear-gradient(180deg, #2f7fd8 0%, #bfe2ff 100%)",
  evening: "linear-gradient(180deg, #29295e 0%, #ff8a5c 100%)",
  night: "linear-gradient(180deg, #03050d 0%, #16224a 100%)",
};

/* ---------------------------------- entry ---------------------------------- */

function Gate({ phase, touch, onEnter }) {
  const { progress, active } = useProgress();
  const ready = !active && progress >= 100;
  const look = LOOKS[phase];
  return (
    <div className="absolute inset-0 z-20 overflow-y-auto">
      <div className="absolute inset-0 opacity-30" style={{ background: SKY_CSS[phase] }} />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/30 backdrop-blur-[3px]" />
      <div className="relative flex min-h-full flex-col justify-center px-5 py-16 sm:px-12 lg:px-20">
        <p className="eyebrow flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_2px] shadow-accent/50" />
          Victor Idowu · The office · {look.label}
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
          Walk into
          <br />
          <span className="text-muted">the office.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base text-muted sm:text-lg">{look.greeting}</p>
        <p className="mt-2 max-w-xl text-sm text-faint">
          Every project is on a screen, presenting itself. Walk up to one, or click it, to see more.
        </p>

        <ul className="mt-8 grid max-w-2xl gap-2 font-mono text-xs text-muted sm:grid-cols-2">
          {(touch
            ? [
                ["Left thumb", "walk (push far to run)"],
                ["Drag", "look around"],
                ["Tap a screen / VIEW", "open the project"],
              ]
            : [
                ["W A S D / arrows", "walk"],
                ["Shift", "run"],
                ["Drag", "look around"],
                ["E / click a screen", "open the project"],
                ["Gamepad", "sticks, A to view, B back"],
                ["Top bar", "jump to a project, change the time"],
              ]
          ).map(([k, v]) => (
            <li key={k}>
              <b className="mr-2 font-medium text-accent">{k}</b>
              {v}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button className="btn-primary text-base disabled:cursor-progress disabled:opacity-60" disabled={!ready} onClick={onEnter}>
            {ready ? (
              <>
                Walk in <span aria-hidden>→</span>
              </>
            ) : (
              `Switching on the screens… ${Math.round(progress)}%`
            )}
          </button>
          <Link href="/projects" className="btn text-muted hover:text-fg">
            Prefer a list? All work →
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- minimap ---------------------------------- */

function Minimap() {
  const dot = useRef();
  const { x0, x1, z0, z1 } = HALL;
  useEffect(() => {
    let raf;
    const tick = () => {
      if (dot.current) {
        const deg = (-player.heading * 180) / Math.PI + 180;
        dot.current.setAttribute("transform", `translate(${player.x - x0} ${player.z - z0}) rotate(${deg})`);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [x0, z0]);

  const W = x1 - x0;
  const D = z1 - z0;
  return (
    <svg viewBox={`-2 -2 ${W + 4} ${D + 4}`} className="w-28 rounded-lg border border-line bg-ink/70 backdrop-blur sm:w-40" aria-label="Office map">
      <rect x={0} y={0} width={W} height={D} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={0.6} />
      <line x1={0} y1={0} x2={W} y2={0} stroke="#9fd3ff" strokeWidth={1.2} />
      <line x1={W} y1={0} x2={W} y2={D} stroke="#9fd3ff" strokeWidth={1.2} />
      <rect x={0} y={WATERFALL.z0 - z0} width={WATERFALL.pool + 0.5} height={WATERFALL.z1 - WATERFALL.z0} fill="#4f8fd0" opacity={0.8} />
      {screens.map((s) => {
        const hx = (Math.cos(s.rot) * s.w) / 2;
        const hz = (-Math.sin(s.rot) * s.w) / 2;
        return (
          <line
            key={s.id}
            x1={s.x - x0 - hx}
            y1={s.z - z0 - hz}
            x2={s.x - x0 + hx}
            y2={s.z - z0 + hz}
            stroke={s.project.color}
            strokeWidth={1.4}
            strokeLinecap="round"
          />
        );
      })}
      <g ref={dot}>
        <path d="M0 -2.6 L2 2 L0 0.9 L-2 2 Z" fill="#86e39a" />
      </g>
    </svg>
  );
}

/* ---------------------------------- controls ---------------------------------- */

function Joystick() {
  const base = useRef();
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const id = useRef(null);
  const R = 52;
  const move = (e) => {
    const r = base.current.getBoundingClientRect();
    let x = e.clientX - (r.left + r.width / 2);
    let y = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(x, y);
    if (d > R) {
      x = (x / d) * R;
      y = (y / d) * R;
    }
    setKnob({ x, y });
    input.joy.x = x / R;
    input.joy.y = -y / R;
  };
  const end = () => {
    id.current = null;
    setKnob({ x: 0, y: 0 });
    input.joy.x = input.joy.y = 0;
  };
  return (
    <div
      ref={base}
      className="relative grid h-32 w-32 touch-none place-items-center rounded-full border-2 border-white/30 bg-black/35"
      onPointerDown={(e) => {
        e.stopPropagation();
        id.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e);
      }}
      onPointerMove={(e) => e.pointerId === id.current && move(e)}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <div className="h-14 w-14 rounded-full bg-fg shadow-[0_0_0_4px_rgba(134,227,154,0.6)]" style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }} />
    </div>
  );
}

function HoldButton({ onHold, label, className = "", children }) {
  const release = (e) => {
    e.stopPropagation();
    onHold(false);
  };
  return (
    <button
      type="button"
      aria-label={label}
      className={`of-btn ${className}`}
      onPointerDown={(e) => {
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        onHold(true);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
    </button>
  );
}

function DPad() {
  const axis = (key, v) => (on) => {
    input.pad[key] = on ? v : input.pad[key] === v ? 0 : input.pad[key];
  };
  return (
    <div className="of-dpad">
      <HoldButton label="Walk forward" className="up" onHold={axis("y", 1)}>▲</HoldButton>
      <HoldButton label="Step left" className="left" onHold={axis("x", -1)}>◀</HoldButton>
      <span className="of-dpad-hub" aria-hidden />
      <HoldButton label="Step right" className="right" onHold={axis("x", 1)}>▶</HoldButton>
      <HoldButton label="Walk back" className="down" onHold={axis("y", -1)}>▼</HoldButton>
    </div>
  );
}

function MoveConsole({ touch, canView, onView }) {
  const [run, setRun] = useState(false);
  useEffect(() => {
    input.run = run;
  }, [run]);
  useEffect(() => () => (input.run = false), []);
  const turn = (v) => (on) => {
    input.turn = on ? v : input.turn === v ? 0 : input.turn;
  };
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] flex items-end justify-between px-4 pb-7" onPointerDown={(e) => e.stopPropagation()}>
      <div className="pointer-events-auto">{touch ? <Joystick /> : <DPad />}</div>
      <div className="pointer-events-auto grid w-36 grid-cols-2 gap-1.5">
        <HoldButton label="Turn left" className="h-11 text-xl" onHold={turn(-1)}>⟲</HoldButton>
        <HoldButton label="Turn right" className="h-11 text-xl" onHold={turn(1)}>⟳</HoldButton>
        <button type="button" aria-pressed={run} className={`of-btn h-14 text-sm ${run ? "of-on" : ""}`} onClick={() => setRun((r) => !r)}>
          Run
        </button>
        <button type="button" className="of-btn of-view h-14 text-sm" disabled={!canView} onClick={onView}>
          View
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------- HUD bits ---------------------------------- */

function PhaseSwitch({ mode, phase, onMode }) {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date()));
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex items-center gap-1 rounded-full border border-line bg-ink/70 p-1 text-xs backdrop-blur">
      <button
        onClick={() => onMode("auto")}
        className={`rounded-full px-3 py-1.5 font-mono transition-colors ${mode === "auto" ? "bg-fg text-ink" : "text-muted hover:text-fg"}`}
        title="Follow your clock"
      >
        {clock || "Now"}
      </button>
      {PHASES.map((p) => (
        <button
          key={p}
          onClick={() => onMode(p)}
          aria-pressed={phase === p}
          className={`hidden rounded-full px-3 py-1.5 transition-colors sm:block ${
            mode !== "auto" && phase === p ? "bg-fg text-ink" : phase === p ? "text-fg" : "text-muted hover:text-fg"
          }`}
        >
          {LOOKS[p].label}
        </button>
      ))}
      <select
        aria-label="Time of day"
        className="rounded-full bg-transparent px-2 py-1.5 text-fg sm:hidden"
        value={mode === "auto" ? "auto" : phase}
        onChange={(e) => onMode(e.target.value)}
      >
        <option value="auto">Auto</option>
        {PHASES.map((p) => (
          <option key={p} value={p}>
            {LOOKS[p].label}
          </option>
        ))}
      </select>
    </div>
  );
}

function JumpMenu({ onJump }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="rounded-full border border-line bg-ink/70 px-3 py-2 text-xs text-fg backdrop-blur hover:border-line-strong">
        Projects ▾
      </button>
      {open && (
        <ul className="absolute right-0 top-11 w-60 overflow-hidden rounded-xl border border-line bg-ink/90 py-1 text-sm backdrop-blur-xl">
          {screens.map((s) => (
            <li key={s.id}>
              <button
                className="flex w-full items-center gap-3 px-3 py-2 text-left text-muted transition-colors hover:bg-white/5 hover:text-fg"
                onClick={() => {
                  onJump(s);
                  setOpen(false);
                }}
              >
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: s.project.color }} />
                {s.project.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------------------------------- project viewer ---------------------------------- */

function Viewer({ id, onClose, onGo }) {
  const s = screens[id];
  const p = s.project;
  const n = screens.length;
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onGo((id + 1) % n);
      if (e.key === "ArrowLeft") onGo((id - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [id, n, onClose, onGo]);

  return (
    <div role="dialog" aria-modal="true" aria-label={p.name} onClick={onClose} className="of-fade absolute inset-0 z-30 grid place-items-center overflow-y-auto bg-ink/90 p-4 backdrop-blur-md">
      <div onClick={(e) => e.stopPropagation()} className="grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="overflow-hidden rounded-2xl border border-line bg-raised shadow-2xl">
          <div className="flex h-9 items-center gap-3 border-b border-line px-4">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
            </span>
            <span className="flex-1 truncate rounded-md bg-white/[0.04] px-2 py-0.5 text-center font-mono text-[11px] text-faint">
              {hostOf(p.url) ?? "private build"}
            </span>
          </div>
          <div className="relative aspect-video" style={{ background: p.img ? undefined : `linear-gradient(135deg, ${p.color}, #0c0c0f)` }}>
            {p.img ? (
              <Image src={p.img} alt={`${p.name} landing page`} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover object-top" />
            ) : (
              <div className="absolute inset-0 grid place-items-center p-8 text-center">
                <p className="font-mono text-sm text-fg/70">Private codebase · API and dashboards</p>
              </div>
            )}
          </div>
        </div>
        <aside className="border-l-2 pl-6" style={{ borderColor: p.color }}>
          <p className="eyebrow">
            Project {String(id + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            {p.role && ` · ${p.role}`}
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">{p.name}</h2>
          <p className="mt-1 text-accent/90">{p.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{p.description}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {p.stack.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-2">
            {p.url && (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Visit site ↗
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                GitHub
              </a>
            )}
          </div>
          <div className="mt-7 flex items-center gap-2 text-sm">
            <button onClick={() => onGo((id - 1 + n) % n)} aria-label="Previous project" className="btn-ghost px-4">
              ←
            </button>
            <button onClick={() => onGo((id + 1) % n)} aria-label="Next project" className="btn-ghost px-4">
              →
            </button>
            <button onClick={onClose} className="btn ml-auto text-muted hover:text-fg">
              Back to the office ✕
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ---------------------------------- shell ---------------------------------- */

export default function Office() {
  const [entered, setEntered] = useState(false);
  const [mode, setMode] = useState("auto");
  const [autoPhase, setAutoPhase] = useState("night");
  const [zone, setZone] = useState(null);
  const [near, setNear] = useState(null);
  const [open, setOpen] = useState(null);
  const [touch, setTouch] = useState(false);
  const [sound, setSound] = useState(false);
  const look = useRef(null);
  const nearRef = useRef(null);
  nearRef.current = near;

  const phase = mode === "auto" ? autoPhase : mode;
  const nearScreen = near == null ? null : screens[near];

  useEffect(() => {
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    setAutoPhase(phaseAt());
    const t = setInterval(() => setAutoPhase(phaseAt()), 60_000);
    // deep links: ?time=night (morning | afternoon | evening | night), ?at=stackup (start at a screen)
    const q = new URLSearchParams(window.location.search);
    if (PHASES.includes(q.get("time"))) setMode(q.get("time"));
    const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const at = screens.find((s) => slug(s.project.name) === q.get("at"));
    player.x = at ? at.spot.x : SPAWN.x;
    player.z = at ? at.spot.z : SPAWN.z;
    input.yaw = at ? at.spot.yaw : SPAWN.yaw;
    input.pitch = 0.28;
    player.heading = input.yaw + Math.PI;
    // the office is a full-screen experience: no page scroll underneath
    document.documentElement.classList.add("overflow-hidden");
    return () => {
      clearInterval(t);
      document.documentElement.classList.remove("overflow-hidden");
      input.enabled = false;
      resetInput();
      stopAmbience();
    };
  }, []);

  useEffect(() => {
    input.enabled = entered && open == null;
    if (!input.enabled) resetInput();
  }, [entered, open]);

  useEffect(() => {
    if (sound) startAmbience();
    else stopAmbience();
  }, [sound]);

  useEffect(() => {
    const down = (e) => {
      if (!input.enabled) return;
      if (e.code === "KeyE" || e.code === "Enter") {
        if (nearRef.current != null) setOpen(nearRef.current);
        return;
      }
      input.keys.add(e.code);
      if (e.code.startsWith("Arrow") || e.code === "Space") e.preventDefault();
    };
    const up = (e) => input.keys.delete(e.code);
    const blur = () => resetInput();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  useEffect(() => {
    input.onView = () => nearRef.current != null && setOpen(nearRef.current);
    input.onClose = () => setOpen(null);
    return () => {
      input.onView = input.onClose = null;
    };
  }, []);

  const onPointerDown = (e) => {
    if (!entered || open != null || look.current) return;
    look.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
  };
  const onPointerMove = (e) => {
    const l = look.current;
    if (!l || l.id !== e.pointerId) return;
    const s = e.pointerType === "touch" ? 0.007 : 0.005;
    input.yaw -= (e.clientX - l.x) * s;
    input.pitch = Math.min(0.95, Math.max(-0.2, input.pitch + (e.clientY - l.y) * s * 0.8));
    l.x = e.clientX;
    l.y = e.clientY;
  };
  const onPointerUp = (e) => {
    if (look.current?.id === e.pointerId) look.current = null;
  };

  const openScreen = useCallback((id) => entered && setOpen(id), [entered]);
  const close = useCallback(() => setOpen(null), []);
  const jump = useCallback((s) => {
    player.x = s.spot.x;
    player.z = s.spot.z;
    input.yaw = s.spot.yaw;
    input.pitch = 0.22;
    player.heading = input.yaw + Math.PI;
  }, []);


  return (
    <div
      className="fixed inset-0 z-[80] touch-none select-none overflow-hidden bg-ink"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Canvas dpr={[1, 1.75]} camera={{ fov: 60, near: 0.1, far: 1200, position: [0, 3, 24] }} gl={{ antialias: true }}>
        <Suspense fallback={null}>
          <Scene phase={phase} onOpen={openScreen} onZone={setZone} onNear={setNear} />
        </Suspense>
      </Canvas>

      {!entered && <Gate phase={phase} touch={touch} onEnter={() => setEntered(true)} />}

      {entered && (
        <>
          <header className="pointer-events-none absolute inset-x-0 top-0 z-[5] flex items-start justify-between gap-3 p-3 sm:p-4">
            <div className="pointer-events-auto flex flex-col items-start gap-3">
              <Link href="/" className="rounded-full border border-line bg-ink/70 px-3 py-2 text-xs text-fg backdrop-blur hover:border-line-strong">
                ← Leave
              </Link>
              <div className="pointer-events-none [text-shadow:0_2px_14px_rgba(0,0,0,0.7)]">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{zone ?? "Walkway"}</p>
                <p className="text-lg font-medium tracking-tight sm:text-2xl">{LOOKS[phase].label} at the office</p>
              </div>
            </div>
            <div className="pointer-events-auto flex flex-col items-end gap-2">
              <div className="flex flex-wrap items-center justify-end gap-2">
                <PhaseSwitch mode={mode} phase={phase} onMode={setMode} />
                <button
                  onClick={() => setSound((s) => !s)}
                  aria-pressed={sound}
                  className={`rounded-full border px-3 py-2 text-xs backdrop-blur transition-colors ${sound ? "border-accent bg-accent text-ink" : "border-line bg-ink/70 text-fg hover:border-line-strong"}`}
                >
                  {sound ? "Sound on" : "Sound off"}
                </button>
                <JumpMenu onJump={jump} />
              </div>
              <Minimap />
            </div>
          </header>

          {nearScreen && open == null && (
            <button
              onClick={() => setOpen(nearScreen.id)}
              className="of-fade absolute bottom-[14vh] left-1/2 z-[5] flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-full bg-fg py-2 pl-2 pr-5 text-sm text-ink shadow-[0_10px_40px_rgba(0,0,0,0.4)] max-md:bottom-[210px]"
            >
              <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-xs font-medium text-fg">{touch ? "VIEW" : "E"}</span>
              <span className="truncate">
                <b className="font-medium">{nearScreen.project.name}</b>
                <span className="text-ink/60"> · {nearScreen.project.tagline}</span>
              </span>
            </button>
          )}

          <MoveConsole touch={touch} canView={!!nearScreen} onView={() => nearScreen && setOpen(nearScreen.id)} />
          {!touch && (
            <p className="pointer-events-none absolute bottom-3 left-1/2 z-[5] -translate-x-1/2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-white/60 max-lg:hidden">
              WASD walk · Shift run · Drag look · E view
            </p>
          )}
        </>
      )}

      {open != null && <Viewer id={open} onClose={close} onGo={setOpen} />}
    </div>
  );
}
