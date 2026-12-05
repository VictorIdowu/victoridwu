"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/profile";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/office", label: "Office" },
  { href: "/contact", label: "Contact" },
];

const lagosTime = () =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
  }).format(new Date());

const Header = () => {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [time, setTime] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setTime(lagosTime());
    const interval = setInterval(() => setTime(lagosTime()), 15_000);

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <motion.header
      initial={reduce ? false : { y: "-100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-line bg-ink/70 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-medium">
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_2px] shadow-accent/50 transition-transform group-hover:scale-125" />
          {profile.name}
        </Link>

        <nav className="flex items-center gap-1 text-sm sm:gap-2">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`rounded-full px-2.5 py-1.5 transition-colors sm:px-3 hover:text-fg ${
                pathname === href ? "bg-raised text-fg" : "text-muted"
              }`}
            >
              {label}
            </Link>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap rounded-full px-3 py-1.5 text-muted transition-colors hover:text-fg sm:inline"
          >
            Résumé ↗
          </a>
          <span className="ml-3 hidden min-w-[9ch] font-mono text-xs text-faint md:inline">
            {time && `Lagos ${time}`}
          </span>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
