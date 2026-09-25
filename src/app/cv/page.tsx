import { Nav } from "@/components/cv/Nav";
import { About } from "@/components/cv/About";
import { Contact } from "@/components/cv/Contact";
import { Credentials } from "@/components/cv/Credentials";
import { Experience } from "@/components/cv/Experience";
import { Hero } from "@/components/cv/Hero";
import { Projects } from "@/components/cv/Projects";
import { TechStack } from "@/components/cv/TechStack";
import { profile } from "@/data/profile";

export default function CvPage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Experience />
        <Projects />
        <Credentials />
        <Contact />
      </main>

      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 font-mono text-xs text-ink-faint sm:flex-row">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with Next.js · React Three Fiber · GSAP</span>
        </div>
      </footer>
    </>
  );
}
