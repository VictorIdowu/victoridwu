import Hero from "../Components/Hero";
import Projects from "../Components/Projects";
import Experience from "../Components/Experience";
import Stack from "../Components/Stack";
import Contact from "../Components/Contact";
import OfficeInvite from "../Components/OfficeInvite";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Projects index="01" limit={4} />
      <OfficeInvite />
      <Experience index="02" />
      <Stack index="03" />
      <Contact compact />
    </>
  );
}
