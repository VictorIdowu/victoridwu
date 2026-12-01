"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const Nav = () => {
  const pathname = usePathname();

  return (
    <footer className={`footer ease-in duration-500 bg-basketball`}>
      <ul className="flex text-base sm:text-xl gap-10 max-w-[1100px] mx-auto">
        {pathname !== "/" && (
          <li className={`nav`}>
            <Link onClick={scrollToTop} href="/" className={`hover`}>
              Home
            </Link>
          </li>
        )}
        {["Projects", "Contact"].map((item, i) => {
          const href = `/${item.toLowerCase()}`;
          return (
            <li key={i + 1} className={`nav `}>
              <Link
                onClick={scrollToTop}
                href={href}
                className={`hover ${pathname === href && "text-secondary-200"}`}
              >
                {item}
              </Link>
            </li>
          );
        })}
        <li className="nav">
          <a
            href="https://drive.google.com/file/d/1U8_0E2rZknKj9oG1XmZl6hVGVLYn-cXd/view?usp=sharing"
            className={`hover`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </li>
      </ul>
    </footer>
  );
};

export default Nav;
