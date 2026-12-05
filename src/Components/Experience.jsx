"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { experience } from "../data/profile";

const ease = [0.22, 1, 0.36, 1];

const Experience = ({ index }) => {
  const reduce = useReducedMotion();
  const from = (v) => (reduce ? false : v);

  return (
    <section className="page py-16 sm:py-24">
      <SectionHeading index={index} eyebrow="Experience" title="Where I've worked." />

      <ol className="relative">
        {/* Top rule draws in from the left */}
        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-0 h-px origin-left bg-white/[0.08]"
          initial={from({ scaleX: 0 })}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
        />
        {experience.map((job) => (
          <motion.li
            key={job.company}
            className="group relative py-8 sm:py-10"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px origin-left bg-white/[0.08]"
              variants={{ hidden: reduce ? {} : { scaleX: 0 }, show: { scaleX: 1 } }}
              transition={{ duration: 1.1, ease }}
            />
            <div className="grid gap-3 sm:grid-cols-[200px_1fr] sm:gap-10">
              <motion.p
                className="font-mono text-xs text-faint transition-colors group-hover:text-accent sm:pt-1.5"
                variants={{ hidden: reduce ? {} : { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.7, ease }}
              >
                {job.period}
              </motion.p>
              <div>
                <motion.h3
                  className="text-lg font-medium tracking-tight"
                  variants={{ hidden: reduce ? {} : { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.7, ease, delay: 0.05 }}
                >
                  {job.company}
                  <span className="text-muted"> · {job.role}</span>
                </motion.h3>
                <motion.ul
                  className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted"
                  variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
                >
                  {job.points.map((point) => (
                    <motion.li
                      key={point}
                      className="flex gap-3"
                      variants={{ hidden: reduce ? {} : { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.6, ease }}
                    >
                      <span
                        aria-hidden
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint transition-colors group-hover:bg-accent"
                      />
                      {point}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
