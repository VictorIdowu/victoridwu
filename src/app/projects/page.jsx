import Projects from "../../Components/Projects";

export const metadata = { title: "Work" };

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <Projects title="Everything I've built, newest first." />
    </div>
  );
}
