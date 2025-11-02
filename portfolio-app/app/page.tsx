import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Navigation from "@/components/Navigation";
import projectsData from "@/data/projects.json";
import { Project, ContactInfo } from "@/lib/types";

export default function Home() {
  const projects: Project[] = projectsData as Project[];

  const contactInfo: ContactInfo = {
    email: "your.email@example.com",
    linkedin: "https://www.linkedin.com/in/yourusername",
    github: "https://github.com/yourusername",
    resumeUrl: "/resume/resume.pdf",
  };

  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Projects projects={projects} />
      <Contact contactInfo={contactInfo} />

      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            Built with Next.js, Tailwind CSS, and Firebase
          </p>
          <p className="text-gray-500 text-sm mt-2">
            {new Date().getFullYear()} - All rights reserved
          </p>
        </div>
      </footer>
    </main>
  );
}
