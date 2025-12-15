"use client"
import { useState, useEffect, useRef } from "react"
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
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      title: "Backend Development",
      icon: <Database className="h-5 w-5" />,
      skills: ["Node.js", "Express.js", "Python", "Java", "C", "C++", "REST APIs", "GraphQL"],
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
      title: "Databases & Storage",
      icon: <Database className="h-5 w-5" />,
      skills: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "Firebase"],
      color: "from-orange-500/20 to-red-500/20",
    },
    {
      title: "DevOps & Cloud",
      icon: <Cloud className="h-5 w-5" />,
      skills: ["Docker", "Git", "GitHub", "CI/CD", "AWS", "Vercel"],
      color: "from-purple-500/20 to-pink-500/20",
    },
    {
      title: "AI & Machine Learning",
      icon: <Brain className="h-5 w-5" />,
      skills: ["TensorFlow", "PyTorch", "NLP", "Computer Vision", "Deep Learning", "Data Science"],
      color: "from-yellow-500/20 to-amber-500/20",
    },
    {
      title: "Specializations",
      icon: <Sparkles className="h-5 w-5" />,
      skills: ["Blockchain", "Full-Stack Development", "App Development", "RPA", "Problem Solving"],
      color: "from-indigo-500/20 to-violet-500/20",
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

  return (
    <section id="skills" ref={sectionRef} className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-purple-500/5 z-0" />
      <div className="absolute inset-0 bg-grid-white/5 z-0" />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable, and intelligent applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`group relative p-6 rounded-xl border border-border bg-gradient-to-br ${category.color} backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:scale-105`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="px-3 py-1 text-xs bg-background/60 hover:bg-primary hover:text-primary-foreground transition-all cursor-default border border-border/50"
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
