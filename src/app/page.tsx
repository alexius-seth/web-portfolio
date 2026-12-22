import { Embers } from "@/components/Embers";
import { MotionRoot } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { TechMatrix } from "@/components/TechMatrix";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <MotionRoot>
      <Embers />
      <Navbar />
      <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <Projects />
        <TechMatrix />
        <Contact />
      </main>
      <Footer />
    </MotionRoot>
  );
}
