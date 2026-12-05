"use client";

import { useEffect, useRef } from "react";

// Slow coloured light drifting behind the whole site, and a soft spotlight that follows the mouse.
const Ambient = () => {
  const spot = useRef();

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        spot.current?.style.setProperty("--x", `${e.clientX}px`);
        spot.current?.style.setProperty("--y", `${e.clientY}px`);
        if (spot.current) spot.current.style.opacity = "1";
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora aurora-a left-[-10%] top-[-10%] h-[50vmax] w-[50vmax] bg-accent" />
      <div className="aurora aurora-b right-[-15%] top-[20%] h-[45vmax] w-[45vmax] bg-[#7aa2ff]" />
      <div className="aurora aurora-c bottom-[-20%] left-[25%] h-[40vmax] w-[40vmax] bg-[#c58bf2] !opacity-[0.1]" />
      <div
        ref={spot}
        className="absolute inset-0 opacity-0 transition-opacity duration-700"
        style={{ background: "radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(134,227,154,0.06), transparent 60%)" }}
      />
      {/* fine grain so the gradients don't band */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
};

export default Ambient;
