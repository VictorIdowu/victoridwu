"use client";

import { Icon } from "@iconify/react";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { stack } from "../data/profile";

const Stack = ({ index }) => {
  const reduce = useReducedMotion();
  const chip = {
    hidden: reduce ? {} : { opacity: 0, y: 10, scale: 0.92 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="page py-16 sm:py-24">
      <SectionHeading index={index} eyebrow="Stack" title="Tools I reach for." />

      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-white/[0.06] md:grid-cols-3">
        {stack.map(({ group, items }, i) => (
          <Reveal key={group} delay={i * 0.06} className="bg-ink p-6 sm:p-8">
            <h3 className="eyebrow">{group}</h3>
            <motion.ul
              className="mt-6 flex flex-wrap gap-2"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              variants={{ show: { transition: { staggerChildren: 0.045, delayChildren: 0.15 + i * 0.08 } } }}
            >
              {items.map(([label, icon]) => (
                <motion.li
                  key={label}
                  variants={chip}
                  whileHover={reduce ? undefined : { y: -3 }}
                  className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
                >
                  <Icon icon={icon} width={16} height={16} aria-hidden />
                  {label}
                </motion.li>
              ))}
            </motion.ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Stack;
