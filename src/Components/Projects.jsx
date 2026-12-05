import Link from "next/link";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/projects";

const Projects = ({ limit, index, title = "Things I've built recently." }) => {
  const shown = limit ? projects.slice(0, limit) : projects;

  return (
    <section className="page py-16 sm:py-24">
      <SectionHeading index={index} eyebrow="Selected work" title={title} />

      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {shown.map((project, i) => (
          <Reveal key={project.name} delay={(i % 2) * 0.08}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      {limit && limit < projects.length && (
        <Reveal className="mt-12 flex justify-center">
          <Link href="/projects" className="btn-ghost group">
            All projects <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>
      )}
    </section>
  );
};

export default Projects;
