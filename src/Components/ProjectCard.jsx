"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { AiFillGithub } from "react-icons/ai";

const TILT = 7; // degrees

// Abstract cover for projects without a screenshot: tinted glow, grid and orbit rings.
const GeneratedCover = ({ name, hue }) => (
  <div
    className="relative h-full w-full"
    style={{
      background: `radial-gradient(120% 90% at 15% 0%, hsl(${hue} 70% 55% / 0.28), transparent 60%),
        radial-gradient(90% 80% at 100% 100%, hsl(${hue + 45} 70% 55% / 0.18), transparent 60%),
        #111114`,
    }}
  >
    <div
      className="absolute inset-0 opacity-40 [mask-image:radial-gradient(closest-side,black,transparent)]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    />
    <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" aria-hidden>
      <g fill="none" stroke={`hsl(${hue} 75% 70%)`} strokeWidth="1">
        <ellipse cx="160" cy="100" rx="118" ry="34" opacity="0.35" transform="rotate(-18 160 100)" />
        <ellipse cx="160" cy="100" rx="88" ry="54" opacity="0.5" transform="rotate(24 160 100)" />
        <circle cx="160" cy="100" r="30" opacity="0.8" />
      </g>
      <circle cx="160" cy="100" r="30" fill={`hsl(${hue} 75% 65% / 0.12)`} />
      <circle cx="268" cy="72" r="3" fill={`hsl(${hue} 80% 75%)`} />
      <circle cx="74" cy="136" r="2" fill="#ededef" opacity="0.7" />
    </svg>
    <span className="absolute bottom-3 left-4 font-mono text-[11px] uppercase tracking-[0.2em] text-fg/60">
      {name}
    </span>
  </div>
);

const ProjectCard = ({ project }) => {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 22 };
  const rotateX = useSpring(useTransform(py, [0, 1], [TILT, -TILT]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-TILT, TILT]), spring);
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(500px circle at ${gx} ${gy}, rgba(255,255,255,0.07), transparent 45%)`;

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const { name, tagline, description, stack, role, img, url, github, hue = 150 } = project;

  return (
    <div className="[perspective:1200px]">
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full rounded-2xl border border-line bg-surface p-3 transition-colors duration-300 hover:border-line-strong"
      >
        <motion.div
          aria-hidden
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div
          className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line"
          style={{ transform: "translateZ(36px)" }}
        >
          {img ? (
            <Image
              src={img}
              alt={`${name} screenshot`}
              fill
              sizes="(min-width: 768px) 540px, 100vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <GeneratedCover name={name} hue={hue} />
          )}
        </div>

        <div className="px-2 pb-2 pt-5" style={{ transform: "translateZ(20px)" }}>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-medium tracking-tight">
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                  {name} <span className="text-faint">↗</span>
                </a>
              ) : (
                name
              )}
            </h3>
            {role && <span className="shrink-0 font-mono text-[11px] text-faint">{role}</span>}
          </div>
          <p className="mt-0.5 text-sm text-accent/90">{tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <ul className="flex flex-wrap gap-1.5">
              {stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
            {github ? (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} on GitHub`}
                className="text-xl text-muted transition-colors hover:text-fg"
              >
                <AiFillGithub />
              </a>
            ) : (
              !url && <span className="font-mono text-[11px] text-faint">Private codebase</span>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export default ProjectCard;
