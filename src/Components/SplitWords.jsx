"use client";

import { motion, useReducedMotion } from "framer-motion";

// Slides each word up from behind a mask. `onView` waits until it scrolls into view;
// otherwise it plays on mount (used in the hero).
const SplitWords = ({ text, className = "", delay = 0, stagger = 0.06, onView = false }) => {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const shown = { y: "0%", rotate: 0 };
  const play = onView
    ? { whileInView: shown, viewport: { once: true, margin: "-60px" } }
    : { animate: shown };

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "110%", rotate: 4 }}
            {...play}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: delay + i * stagger }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
};

export default SplitWords;
