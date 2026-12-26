import Skills from "@/components/Skills/Skills";
import MainTitle from "@/components/MainTitle/MainTitle";
import Projects from "@/components/Projects/Projects";
import Experiences from "@/components/Experiences/Experiences";
import Contact from "@/components/Contact/Contact";

export default function Home() {
  return (
    <main>
      <MainTitle />
      <Projects />
      <Skills />
      <Experiences />
      <Contact />
    </main>
  );
}
