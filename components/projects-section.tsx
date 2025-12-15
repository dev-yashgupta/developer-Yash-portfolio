"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Cpu, Brain, Zap } from "lucide-react"

export function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      title: "TikTok India",
      description:
        "A new platform for short video sharing with login, profile, discovery, and notification features. Created a vibrant platform for short video sharing, integrating multiple features and ensuring a seamless user experience.",
      image: "/projects/tiktok-india.jpg",
      technologies: ["JavaScript", "Node.js", "MongoDB", "React"],
      github: "https://github.com/developer-yashgupta/TikTok-India",
      demo: "#",
      icon: <Zap className="h-6 w-6" />,
      category: "Full-Stack",
    },
    {
      title: "Sofia - Advanced AI Assistant",
      description:
        "Sofia is your personalized AI assistant with deep expertise in cybersecurity, programming, and technical research. An intelligent system designed to help with complex technical challenges.",
      image: "/projects/sofia-ai.jpg",
      technologies: ["Python", "AI/ML", "NLP"],
      github: "https://github.com/developer-yashgupta/Sofia---Advanced-AI-Assistant",
      demo: "#",
      icon: <Brain className="h-6 w-6" />,
      category: "AI/ML",
    },
    {
      title: "Basti Ki Pathshala Foundation",
      description:
        "A comprehensive web platform for the Basti Ki Pathshala Foundation, dedicated to providing quality learning opportunities for children in slum communities across India. Modern, responsive web platform with donation and volunteer features.",
      image: "/projects/basti-pathshala.jpg",
      technologies: ["EJS", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/developer-yashgupta/Basti-Ki-Pathshala-Foundation",
      demo: "#",
      icon: <Cpu className="h-6 w-6" />,
      category: "Social Impact",
    },
    {
      title: "TikTok India Landing Page",
      description:
        "TikTok India Create, Share, and Connect - A modern landing page showcasing the platform's features and capabilities with beautiful design.",
      image: "/projects/tiktok-landing.jpg",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/developer-yashgupta/Tiktok-India-landing-page",
      demo: "#",
      icon: <Zap className="h-6 w-6" />,
      category: "Web Design",
    },
    {
      title: "PulseFlow",
      description:
        "PulseFlow is an AI-powered analytics platform that connects employee wellbeing with business outcomes, predicting burnout and optimizing team performance in real-time.",
      image: "/projects/pulseflow.jpg",
      technologies: ["TypeScript", "Next.js", "AI/ML", "Analytics"],
      github: "https://github.com/developer-yashgupta/pulseFlow",
      demo: "#",
      icon: <Brain className="h-6 w-6" />,
      category: "AI Analytics",
    },
  ]

  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/5 z-0" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg">
            A selection of recent projects showcasing my expertise in full-stack development and AI
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all"
            >
              <div className="grid md:grid-cols-5 gap-0">
                <div className="md:col-span-2 relative overflow-hidden bg-muted">
                  <Badge className="absolute top-4 left-4 z-10 bg-primary">{project.category}</Badge>
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="md:col-span-3 p-8 space-y-4">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button size="sm" variant="outline" className="gap-2 bg-transparent" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                    <Button size="sm" variant="ghost" className="gap-2" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
