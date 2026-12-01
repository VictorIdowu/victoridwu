"use client";

import Socials from "./Socials";
import { profile } from "../data/profile";

const Footer = () => (
  <footer className="mt-32 border-t border-line">
    <div className="page flex flex-col gap-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name}
        <span className="mx-2 text-faint">·</span>
        Built with Next.js, Three.js &amp; Tailwind
      </p>
      <Socials />
    </div>
  </footer>
);

export default Footer;
