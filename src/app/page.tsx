import Hero from "@/components/Hero";
import About from "@/components/About";
import SkillsMarquee from "@/components/SkillsMarquee";
import ProjectShowcase from "@/components/ProjectShowcase";
import ResearchInvolvement from "@/components/ResearchInvolvement";
import EducationCertifications from "@/components/EducationCertifications";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background-dark overflow-hidden flex flex-col">
      {/* Cinematic Grid Lines - Absolute Overlay */}
      <div className="absolute inset-0 pointer-events-none z-[1] flex justify-between px-6 md:px-16">
        <div className="w-[1px] h-full bg-text-cream/[0.02]" />
        <div className="w-[1px] h-full bg-text-cream/[0.02] hidden md:block" />
        <div className="w-[1px] h-full bg-text-cream/[0.02] hidden md:block" />
        <div className="w-[1px] h-full bg-text-cream/[0.02]" />
      </div>

      {/* Sections Container */}
      <div className="relative z-10 w-full flex flex-col">
        <Hero />
        <About />
        <SkillsMarquee />
        <ProjectShowcase />
        <ResearchInvolvement />
        <EducationCertifications />
        <Footer />
      </div>
    </main>
  );
}
