import Link from "next/link";
import { BsWhatsapp } from "react-icons/bs";
import { MdOutlineEmail } from "react-icons/md";
import Reveal from "./Reveal";
import Socials from "./Socials";
import { profile } from "../data/profile";

// `compact` is the call-to-action at the bottom of the home page; the full version is /contact.
const Contact = ({ compact = false }) => (
  <section className={`page ${compact ? "py-16 sm:py-24" : "pb-10 pt-36 sm:pt-44"}`}>
    <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 sm:px-14 sm:py-20">
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />
      <p className="eyebrow">Contact</p>
      <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-tight sm:text-5xl">
        Have a project in mind? <span className="text-muted">Let&apos;s talk.</span>
      </h2>
      <p className="mt-5 max-w-lg text-muted">
        Got a question or a proposal? I&apos;m open to work. Get in touch.
      </p>

      <a
        href={`mailto:${profile.email}`}
        className="mt-10 inline-block break-all text-xl font-medium tracking-tight text-fg underline decoration-white/20 decoration-1 underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-3xl"
      >
        {profile.email}
      </a>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a href={`mailto:${profile.email}`} className="btn-primary">
          <MdOutlineEmail aria-hidden /> Write me
        </a>
        <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          <BsWhatsapp aria-hidden /> WhatsApp
        </a>
        {compact ? (
          <Link href="/contact" className="btn text-muted hover:text-fg">
            More ways to reach me →
          </Link>
        ) : (
          <Socials className="ml-1" />
        )}
      </div>
    </Reveal>
  </section>
);

export default Contact;
