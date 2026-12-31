import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Experience } from "@/sections/Experience";
import { Projects } from "@/sections/Projects";
import { Achievements } from "@/sections/Achievements";
import { Skills } from "@/sections/Skills";
import { Academics } from "@/sections/Academics";
import { Extracurricular } from "@/sections/Extracurricular";
import { Ambient } from "@/components/ui/Ambient";
import { CursorStreak } from "@/components/ui/CursorStreak";
import { Contact } from "@/sections/Contact";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <Ambient />
      <CursorStreak />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Achievements />
        <Academics />
        <Extracurricular />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
