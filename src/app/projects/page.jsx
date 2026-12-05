import Link from "next/link";
import Projects from "../../Components/Projects";

export const metadata = { title: "Work" };

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <Projects title="A selection of products I've built and shipped." />
      <div className="page -mt-4 flex justify-center pb-8">
        <Link href="/office" className="btn-ghost group">
          <span aria-hidden className="text-accent">◐</span> Prefer a walk? See them on the screens in my office
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  );
}
