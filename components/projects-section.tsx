"use client"

import type React from "react"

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
    {
      title: "BillSplit",
      description:
        "A smart bill splitting application that helps groups easily split expenses and track shared costs. Perfect for roommates, events, and group outings with real-time calculations and settlement tracking.",
      image: "/projects/billsplit.jpg",
      technologies: ["TypeScript", "React", "Node.js"],
      github: "https://github.com/developer-yashgupta/BillSplit-",
      demo: "#",
      icon: <Zap className="h-6 w-6" />,
      category: "Web App",
    },
    {
      title: "AI Interview Exam",
      description:
        "An AI-powered interview and examination platform that conducts intelligent technical assessments, evaluates responses using advanced NLP, and provides detailed feedback for skill improvement.",
      image: "/projects/ai-interview.jpg",
      technologies: ["Python", "AI/ML", "NLP", "Flask"],
      github: "https://github.com/developer-yashgupta/AI-interview-exam",
      demo: "#",
      icon: <Brain className="h-6 w-6" />,
      category: "AI/ML",
    },
    {
      title: "Random Chat",
      description:
        "A real-time random chat application that connects users instantly for conversations. Features anonymous chatting with modern UI and WebSocket integration for live messaging.",
      image: "/projects/random-chat.jpg",
      technologies: ["TypeScript", "Next.js", "WebSocket"],
      github: "https://github.com/developer-yashgupta/Random-chat",
      demo: "#",
      icon: <Zap className="h-6 w-6" />,
      category: "Web App",
    },
    {
      title: "Task Tracker",
      description:
        "A comprehensive task management application that helps organize, track, and prioritize your work. Features task categorization, deadline management, and progress visualization.",
      image: "/projects/task-tracker.jpg",
      technologies: ["TypeScript", "React", "Node.js", "MongoDB"],
      github: "https://github.com/developer-yashgupta/Task-Tracker",
      demo: "#",
      icon: <Cpu className="h-6 w-6" />,
      category: "Productivity",
    },
    {
      title: "VAC Course",
      description:
        "An online course platform delivering educational content with structured learning paths. Features course management, student enrollment, and progress tracking.",
      image: "/projects/vac-course.jpg",
      technologies: ["PHP", "MySQL", "JavaScript"],
      github: "https://github.com/developer-yashgupta/vac-course",
      demo: "#",
      icon: <Cpu className="h-6 w-6" />,
      category: "Education",
    },
    {
      title: "CodeLearn",
      description:
        "An interactive coding learning platform designed to teach programming concepts through hands-on tutorials and coding exercises. Perfect for beginners and intermediate learners.",
      image: "/projects/codelearn.jpg",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/developer-yashgupta/CodeLearn",
      demo: "#",
      icon: <Brain className="h-6 w-6" />,
      category: "Education",
    },
    {
      title: "Gupta Events",
      description:
        "An event management and ticketing platform for organizing and promoting events. Features event creation, ticket sales, and attendee management with beautiful event listings.",
      image: "/projects/gupta-events.jpg",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/developer-yashgupta/gupta-events",
      demo: "#",
      icon: <Zap className="h-6 w-6" />,
      category: "Web Design",
    },
  ]

  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/5 z-0" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-16 scroll-fade-in">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg">
            A selection of recent projects showcasing my expertise in full-stack development and AI
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all card-hover-lift scroll-fade-in"
              style={{ "--stagger-delay": `${index * 150}ms` } as React.CSSProperties}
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
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="text-xs text-reveal bg-primary/20 text-foreground border border-primary/30"
                        style={{ "--stagger-delay": `${techIndex * 30}ms` } as React.CSSProperties}
                      >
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
