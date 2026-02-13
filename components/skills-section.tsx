"use client"
import { useState, useEffect, useRef } from "react"
import type React from "react"

import { Badge } from "@/components/ui/badge"
import { Code, Database, Cloud, Brain, Sparkles } from "lucide-react"

export function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code className="h-5 w-5" />,
      skills: ["React", "React Native", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
      color: "cyan",
    },
    {
      title: "Backend Development",
      icon: <Database className="h-5 w-5" />,
      skills: ["Node.js", "Express.js", "Python", "Java", "C", "C++", "REST APIs", "GraphQL"],
      color: "lime",
    },
    {
      title: "Databases & Storage",
      icon: <Database className="h-5 w-5" />,
      skills: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "Firebase"],
      color: "magenta",
    },
    {
      title: "DevOps & Cloud",
      icon: <Cloud className="h-5 w-5" />,
      skills: ["Docker", "Git", "GitHub", "CI/CD", "AWS", "Vercel"],
      color: "cyan",
    },
    {
      title: "AI & Machine Learning",
      icon: <Brain className="h-5 w-5" />,
      skills: ["TensorFlow", "PyTorch", "NLP", "Computer Vision", "Deep Learning", "Data Science"],
      color: "lime",
    },
    {
      title: "Specializations",
      icon: <Sparkles className="h-5 w-5" />,
      skills: ["Blockchain", "Full-Stack Development", "App Development", "RPA", "Problem Solving"],
      color: "magenta",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const colorMap = {
    cyan: "border-cyan-500 bg-cyan-500/5 hover:bg-cyan-500/10",
    lime: "border-lime-500 bg-lime-500/5 hover:bg-lime-500/10",
    magenta: "border-magenta-500 bg-magenta-500/5 hover:bg-magenta-500/10",
  }

  const textColorMap = {
    cyan: "text-cyan-400",
    lime: "text-lime-400",
    magenta: "text-magenta-400",
  }

  return (
    <section id="skills" ref={sectionRef} className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-magenta-500/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="text-center mb-16 scroll-fade-in">
          <h2 className="text-5xl font-black mb-4 tracking-tight">
            <span className="gradient-text-hero">SKILLS</span> & TECH
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive toolkit for building modern, scalable, and intelligent applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`group relative p-8 rounded-xl border-2 ${colorMap[category.color as keyof typeof colorMap]} backdrop-blur-sm transition-all duration-300 hover:scale-105 scroll-fade-in card-hover-lift`}
              style={{ "--stagger-delay": `${index * 100}ms` } as React.CSSProperties}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-lg ${textColorMap[category.color as keyof typeof textColorMap]}`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className={`px-3 py-1 text-xs bg-background/80 border ${
                      colorMap[category.color as keyof typeof colorMap]
                    } text-reveal`}
                    style={{ "--stagger-delay": `${skillIndex * 50}ms` } as React.CSSProperties}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
