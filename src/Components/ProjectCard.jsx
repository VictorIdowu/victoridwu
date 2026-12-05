"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { AiFillGithub } from "react-icons/ai";
import PlantCover from "./PlantCover";
import { hostOf } from "../data/projects";

const TILT = 7; // degrees

const ProjectCard = ({ project }) => {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 22 };
  const rotateX = useSpring(useTransform(py, [0, 1], [TILT, -TILT]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-TILT, TILT]), spring);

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

  const { name, tagline, description, stack, role, img, url, github, hue, motif } = project;

  return (
    <div className="[perspective:1200px]">
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full rounded-2xl border border-line bg-surface p-3 transition-colors duration-300 hover:border-line-strong"
      >
        {/* A little browser window: the preview reads as the live site */}
        <div
          className="overflow-hidden rounded-xl border border-line bg-raised"
          style={{ transform: "translateZ(36px)" }}
        >
          <div className="flex h-8 items-center gap-3 border-b border-line px-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
            </span>
            <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-faint">
              {url ? (
                <>
                  <svg aria-hidden viewBox="0 0 16 16" className="h-2.5 w-2.5 shrink-0 fill-current">
                    <path d="M4 7V5a4 4 0 1 1 8 0v2h1v8H3V7h1Zm2 0h4V5a2 2 0 1 0-4 0v2Z" />
                  </svg>
                  <span className="truncate">{hostOf(url)}</span>
                </>
              ) : (
                <span className="truncate">private build</span>
              )}
            </span>
            {url && (
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                Live
              </span>
            )}
          </div>
          <div className="relative aspect-[16/9] overflow-hidden">
            {img ? (
              <Image
                src={img}
                alt={`${name} landing page`}
                fill
                sizes="(min-width: 768px) 540px, 100vw"
                className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
              />
            ) : (
              <PlantCover name={name} hue={hue} motif={motif} />
            )}
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden
                className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-ink/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <span className="rounded-full bg-fg px-3 py-1.5 text-xs font-medium text-ink">Visit site ↗</span>
              </a>
            )}
          </div>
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
