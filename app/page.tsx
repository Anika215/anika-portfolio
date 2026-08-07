import { Intro } from "@/components/home/intro";
import { SelectedWork } from "@/components/home/selected-work";
import { Lab } from "@/components/home/lab";
import { Signal } from "@/components/home/signal";
import { Thinking } from "@/components/home/thinking";
import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";

export default function Home() {
  return (
    <div id="top">
      <Intro />
      <SelectedWork />
      <Lab />
      <Signal />
      <Thinking />
      <About />
      <Contact />
    </div>
  );
}
