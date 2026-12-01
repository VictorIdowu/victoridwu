import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience } from "../data/profile";

const Experience = ({ index }) => (
  <section className="page py-16 sm:py-24">
    <SectionHeading index={index} eyebrow="Experience" title="Where I've worked." />

    <ol className="border-t border-line">
      {experience.map((job) => (
        <Reveal as="li" key={job.company} className="border-b border-line py-8 sm:py-10">
          <div className="grid gap-3 sm:grid-cols-[200px_1fr] sm:gap-10">
            <p className="font-mono text-xs text-faint sm:pt-1.5">{job.period}</p>
            <div>
              <h3 className="text-lg font-medium tracking-tight">
                {job.company}
                <span className="text-muted"> · {job.role}</span>
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  </section>
);

export default Experience;
