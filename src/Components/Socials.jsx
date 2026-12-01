import { AiFillGithub } from "react-icons/ai";
import { BiLogoLinkedin } from "react-icons/bi";
import { MdOutlineEmail } from "react-icons/md";
import { profile } from "../data/profile";

const socials = [
  { label: "GitHub", icon: AiFillGithub, url: profile.github },
  { label: "LinkedIn", icon: BiLogoLinkedin, url: profile.linkedin },
  { label: "Email", icon: MdOutlineEmail, url: `mailto:${profile.email}` },
];

const Socials = ({ className = "" }) => (
  <ul className={`flex items-center gap-2 ${className}`}>
    {socials.map(({ label, icon: Icon, url }) => (
      <li key={label}>
        <a
          href={url}
          aria-label={label}
          target="_blank"
          rel="noopener noreferrer"
          className="grid h-9 w-9 place-items-center rounded-full border border-line text-lg text-muted transition-colors hover:border-line-strong hover:text-fg"
        >
          <Icon />
        </a>
      </li>
    ))}
  </ul>
);

export default Socials;
