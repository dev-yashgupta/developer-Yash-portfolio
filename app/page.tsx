import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { ExperienceSection } from "@/components/experience-section"
import { CertificationsSection } from "@/components/certifications-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { ScrollObserver } from "@/components/scroll-observer"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <ScrollObserver />
      <Navigation />
      <section id="section-hero" className="scroll-snap-section">
        <HeroSection />
      </section>
      <section id="section-about" className="scroll-snap-section">
        <AboutSection />
      </section>
      <section id="section-skills" className="scroll-snap-section">
        <SkillsSection />
      </section>
      <section id="section-projects" className="scroll-snap-section">
        <ProjectsSection />
      </section>
      <section id="section-experience" className="scroll-snap-section">
        <ExperienceSection />
      </section>
      <section id="section-certifications" className="scroll-snap-section">
        <CertificationsSection />
      </section>
      <section id="section-contact" className="scroll-snap-section">
        <ContactSection />
      </section>
      <footer className="py-8 text-center text-muted-foreground border-t border-border/50">
        <p>&copy; 2025 Yash Gupta. All rights reserved.</p>
      </footer>
    </main>
  )
}
