import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { Projects } from "@/components/home/projects";
import { Skills } from "@/components/home/skills";
import { Contact } from "@/components/home/contact";

export default function Home() {
  return (
    <div id="top">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}
