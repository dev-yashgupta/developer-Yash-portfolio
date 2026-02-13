"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Github, Linkedin, ChevronDown } from "lucide-react"

export function HeroSection() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-magenta-500/20 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto max-w-4xl text-center space-y-8 relative z-20">
        <div className="space-y-4">
          <p className="text-cyan-400 text-sm font-mono scroll-fade-in neon-text-cyan">
            {"> "} Welcome to my portfolio {" <"}
          </p>
          <h1
            className="text-6xl md:text-8xl font-black text-foreground scroll-fade-in tracking-tighter"
            style={{ animationDelay: "100ms" }}
          >
            <span className="gradient-text-hero">YASH GUPTA</span>
          </h1>
          <h2
            className="text-2xl md:text-4xl text-muted-foreground font-bold scroll-fade-in"
            style={{ animationDelay: "200ms" }}
          >
            Full-Stack Developer <span className="neon-text-cyan">&</span> AI Engineer
          </h2>
        </div>

        <p
          className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed scroll-fade-in"
          style={{ animationDelay: "300ms" }}
        >
          Building intelligent solutions with <span className="neon-text-magenta">React</span>,{" "}
          <span className="neon-text-cyan">Node.js</span>, and <span className="neon-text-lime">AI/ML</span> that
          transform ideas into reality.
        </p>

        <div className="flex flex-wrap gap-4 justify-center scroll-fade-in" style={{ animationDelay: "400ms" }}>
          <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold neon-border">
            View My Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-magenta-500 text-magenta-400 hover:bg-magenta-500/10 neon-border bg-transparent"
          >
            Get In Touch
          </Button>
        </div>

        <div className="flex gap-6 justify-center pt-4">
          <a
            href="https://github.com/developer-yashgupta"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg neon-border text-cyan-400 hover:bg-cyan-500/20 transition-all"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/developer-yash/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg neon-border text-magenta-400 hover:bg-magenta-500/20 transition-all"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:yashgupta9437@gmail.com"
            className="p-3 rounded-lg neon-border text-lime-400 hover:bg-lime-500/20 transition-all"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
          <ChevronDown className="h-8 w-8 text-cyan-400" />
        </div>
      </div>
    </section>
  )
}
