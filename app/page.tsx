import { HeroSection } from "@/components/hero-section"
import { ManifestoTicker } from "@/components/manifesto-ticker"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { ExperienceSection } from "@/components/experience-section"
import { RecognitionSection } from "@/components/recognition-section"
import { CertificationsSection } from "@/components/certifications-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <ManifestoTicker />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <RecognitionSection />
      <CertificationsSection />
      <ContactSection />
      <footer className="border-t border-white/10 px-4 py-8 text-center text-[10px] text-zinc-600">
        <p>© {new Date().getFullYear()} Yash Gupta · Software Engineer · Built with care.</p>
      </footer>
    </main>
  )
}
