"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Code, Lightbulb, Users, Zap } from "lucide-react"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const values = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, efficient code following best practices",
    },
    {
      icon: Zap,
      title: "AI Integration",
      description: "Leveraging ML and AI to create intelligent solutions",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Strong team player with excellent communication skills",
    },
    {
      icon: Lightbulb,
      title: "Performance",
      description: "Building fast, scalable, and responsive applications",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-24 relative bg-background">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse floating-animation" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse floating-animation"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <div className={`text-center mb-16 ${isVisible ? "fade-in-up" : "opacity-0"}`}>
          <h2 className="text-4xl font-bold mb-4 text-foreground">About Me</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            I'm a passionate full-stack developer with over 3 years of experience building modern web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
          <div className="space-y-6">
            <div
              className={`bg-card rounded-lg p-8 border border-border ${isVisible ? "fade-in-up stagger-animation" : "opacity-0"}`}
              style={{ "--stagger-delay": "200ms" } as React.CSSProperties}
            >
              <img
                src="https://avatars.githubusercontent.com/u/197498795?v=4"
                alt="Yash Gupta"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover transition-all duration-300 hover:border-primary/40"
              />
              <h3 className="text-xl font-bold text-center mb-2 text-foreground">Yash Gupta</h3>
              <p className="text-muted-foreground text-center">Software Engineer</p>
            </div>
          </div>

          <div className="space-y-4">
            <p
              className={`text-foreground leading-relaxed ${isVisible ? "fade-in-up stagger-animation" : "opacity-0"}`}
              style={{ "--stagger-delay": "400ms" } as React.CSSProperties}
            >
              I'm a passionate Software Engineer and AI Innovator with expertise in Artificial Intelligence, Blockchain,
              Web Development, App Development, and Full-stack Development. I love working with cutting-edge
              technologies and am always eager to learn and explore new possibilities.
            </p>
            <p
              className={`text-muted-foreground leading-relaxed ${isVisible ? "fade-in-up stagger-animation" : "opacity-0"}`}
              style={{ "--stagger-delay": "600ms" } as React.CSSProperties}
            >
              Currently pursuing Master in Computer Application at Chandigarh University. My journey includes building
              diverse projects from TikTok India clone to AI assistants like Sofia, and developing platforms for social
              causes like Basti Ki Pathshala Foundation. I believe in creating solutions that make a real impact.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className={`text-center space-y-3 ${isVisible ? "fade-in-up stagger-animation" : "opacity-0"}`}
              style={{ "--stagger-delay": `${800 + index * 100}ms` } as React.CSSProperties}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                <value.icon className="h-6 w-6" />
              </div>
              <h4 className="font-semibold text-foreground">{value.title}</h4>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
