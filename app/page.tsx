import { Intro } from "@/components/home/intro";
import { Built } from "@/components/home/built";
import { Experience } from "@/components/home/experience";
import { Contact } from "@/components/home/contact";

export default function Home() {
  return (
    <div id="top">
      <Intro />
      <Built />
      <Experience />
      <Contact />
    </div>
  );
}
