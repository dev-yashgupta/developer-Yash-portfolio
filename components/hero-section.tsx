"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Github, Linkedin, ChevronDown } from "lucide-react"
import { NeuralNetwork } from "./neural-network"
import { AIParticles } from "./ai-particles"

export function HeroSection() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-purple-500/10 z-0" />

      <AIParticles />

      <NeuralNetwork />

      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 z-10" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto max-w-4xl text-center space-y-8 relative z-20">
        <div className="space-y-4">
          <p className="text-primary text-sm font-mono">Hi, I'm</p>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground">
            <span className="text-primary">Yash Gupta</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-muted-foreground font-medium">Full-Stack Developer & AI Engineer</h2>
        </div>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Passionate Software Engineer and AI Innovator with expertise in Artificial Intelligence (AI), Blockchain, Web,
          App and Full-stack Development. Creating intelligent solutions that transform ideas into reality.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            View My Work
          </Button>
          <Button size="lg" variant="outline">
            Get In Touch
          </Button>
        </div>

        <div className="flex gap-6 justify-center pt-4">
          <a
            href="https://github.com/developer-yashgupta"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/developer-yash/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:yashgupta9437@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
          <ChevronDown className="h-8 w-8 text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
