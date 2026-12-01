"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Socials from "./Socials";
import { profile } from "../data/profile";

// WebGL only runs in the browser; load it after the text so it never blocks first paint.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const ease = [0.22, 1, 0.36, 1];

const Hero = () => {
  const reduce = useReducedMotion();
  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay },
  });

  return (
    <section className="page grid min-h-[calc(100svh-4rem)] items-center gap-6 pb-16 pt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pt-16">
      <div className="relative z-10 order-2 lg:order-1">
        <motion.p {...rise(0)} className="eyebrow flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Open to work · {profile.location}
        </motion.p>

        <motion.h1
          {...rise(0.08)}
          className="mt-6 text-[2.6rem] font-medium leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
        >
          Full-stack
          <br />
          <span className="text-muted">developer.</span>
        </motion.h1>

        <motion.p {...rise(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          I&apos;m {profile.name.split(" ")[0]}. For 4+ years I&apos;ve built production apps for
          banking, fintech and marketplace clients, from a regulatory platform rendering 10,000+
          records per view to the APIs behind it.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
          <Link href="/projects" className="btn-primary">
            View work <span aria-hidden>→</span>
          </Link>
          <Link href="/contact" className="btn-ghost">
            Get in touch
          </Link>
          <Socials className="ml-1" />
        </motion.div>
      </div>

      <div className="relative order-1 -mx-4 h-[300px] sm:h-[380px] lg:order-2 lg:mx-0 lg:h-[560px]">
        <div
          aria-hidden
          className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(134,227,154,0.12),transparent)] blur-2xl"
        />
        <HeroScene />
      </div>
    </section>
  );
};

export default Hero;
