"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Socials from "./Socials";
import SplitWords from "./SplitWords";
import HeroCollage from "./HeroCollage";
import { interests, profile } from "../data/profile";

const ease = [0.22, 1, 0.36, 1];

const Hero = () => {
  const reduce = useReducedMotion();
  const rise = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay },
  });

  return (
    <>
      <section className="page grid min-h-[calc(100svh-4rem)] items-center gap-12 pb-12 pt-28 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pt-20">
        <div className="relative z-10">
          <motion.p {...rise(0)} className="eyebrow flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to work · {profile.location}
          </motion.p>

          <h1 className="mt-6 text-[2.6rem] font-medium leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
            <SplitWords text="Full-stack" delay={0.1} />
            <br />
            <SplitWords text="developer." delay={0.22} className="text-muted" />
          </h1>

          <motion.p {...rise(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m {profile.name.split(" ")[0]}. For 4+ years I&apos;ve built production apps for
            banking, fintech and marketplace clients, from a regulatory platform rendering 10,000+
            records per view to the APIs behind it. Off the clock: good clothes, good books, loud
            music and how businesses grow.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn-primary group">
              View work <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <Link href="/office" className="btn-ghost group">
              <span aria-hidden className="text-accent">◐</span> Walk into my office
            </Link>
            <Socials className="ml-1" />
          </motion.div>
        </div>

        <HeroCollage />
      </section>

      {/* a slow ribbon of the things I care about */}
      <div className="relative overflow-hidden border-y border-line py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden>
        <div className="marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {interests.marquee.map((word, i) => (
                <span key={`${copy}-${word}`} className="flex items-center whitespace-nowrap px-6 text-lg font-medium tracking-tight text-muted sm:text-2xl">
                  {word}
                  <span className={`ml-12 h-1.5 w-1.5 rounded-full ${["bg-accent", "bg-[#ffd23a]", "bg-[#ef5a24]", "bg-[#7aa2ff]", "bg-[#c58bf2]"][i % 5]}`} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;
