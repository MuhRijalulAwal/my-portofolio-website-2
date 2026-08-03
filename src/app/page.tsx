import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Certificates from "@/components/Certificates";

export default function Home() {
  return (
    <main className="relative bg-bg text-ink">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Work />
      <Certificates />
      {/* <Process /> */}
      <Contact />
    </main>
  );
}
