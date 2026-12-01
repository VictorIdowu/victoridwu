"use client";

import { Icon } from "@iconify/react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { stack } from "../data/profile";

const Stack = ({ index }) => (
  <section className="page py-16 sm:py-24">
    <SectionHeading index={index} eyebrow="Stack" title="Tools I reach for." />

    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-white/[0.06] md:grid-cols-3">
      {stack.map(({ group, items }, i) => (
        <Reveal key={group} delay={i * 0.06} className="bg-ink p-6 sm:p-8">
          <h3 className="eyebrow">{group}</h3>
          <ul className="mt-6 flex flex-wrap gap-2">
            {items.map(([label, icon]) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <Icon icon={icon} width={16} height={16} aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Stack;
