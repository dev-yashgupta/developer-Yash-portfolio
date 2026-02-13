"use client"
import { useState, useEffect, useRef } from "react"
import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, ExternalLink } from "lucide-react"

export function CertificationsSection() {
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

  const certifications = [
    {
      name: "Introduction to AI (25GPA104)",
      issuer: "Chandigarh University - Advance Credit Program",
      date: "2025",
      image: "/certifications/acp-ai.jpg",
      credentialId: "ACP-L1-P1",
      skills: ["Artificial Intelligence", "Machine Learning", "AI Fundamentals"],
    },
    {
      name: "Basics of Java Programming (25GPA105)",
      issuer: "Chandigarh University - Advance Credit Program",
      date: "2025",
      image: "/certifications/acp-java.jpg",
      credentialId: "ACP-L1-P2",
      skills: ["Java", "Programming", "OOP"],
    },
    {
      name: "Badminton (25GPA201)",
      issuer: "Chandigarh University - Advance Credit Program",
      date: "2025",
      image: "/certifications/acp-badminton.jpg",
      credentialId: "ACP-L1-P3",
      skills: ["Sports", "Physical Education", "Badminton"],
    },
    {
      name: "Introduction to Data Science",
      issuer: "Wingspan",
      date: "October 2025",
      image: "/certifications/wingspan-ds.jpg",
      credentialId: "Wingspan-DS-2025",
      skills: ["Data Science", "Analytics", "Data Analysis"],
    },
    {
      name: "Introduction to Natural Language Processing",
      issuer: "Wingspan",
      date: "October 2025",
      image: "/certifications/wingspan-nlp.jpg",
      credentialId: "Wingspan-NLP-2025",
      skills: ["NLP", "Text Processing", "AI"],
    },
    {
      name: "Introduction to Artificial Intelligence",
      issuer: "Wingspan",
      date: "October 2025",
      image: "/certifications/wingspan-ai.jpg",
      credentialId: "Wingspan-AI-2025",
      skills: ["AI", "Machine Learning", "Neural Networks"],
    },
    {
      name: "Introduction to Deep Learning",
      issuer: "Wingspan",
      date: "October 2025",
      image: "/certifications/wingspan-dl.jpg",
      credentialId: "Wingspan-DL-2025",
      skills: ["Deep Learning", "Neural Networks", "TensorFlow"],
    },
    {
      name: "Computer Vision 101",
      issuer: "Wingspan",
      date: "October 2025",
      image: "/certifications/wingspan-cv.jpg",
      credentialId: "Wingspan-CV-2025",
      skills: ["Computer Vision", "Image Processing", "AI"],
    },
    {
      name: "Introduction to Robotic Process Automation",
      issuer: "Wingspan",
      date: "October 2025",
      image: "/certifications/wingspan-rpa.jpg",
      credentialId: "Wingspan-RPA-2025",
      skills: ["RPA", "Automation", "Process Optimization"],
    },
    {
      name: "Python (Basic)",
      issuer: "HackerRank",
      date: "2024",
      image: "/certifications/hackerrank-python.jpg",
      credentialId: "HackerRank Badge",
      skills: ["Python", "Programming", "Problem Solving"],
    },
    {
      name: "JavaScript (Intermediate)",
      issuer: "HackerRank",
      date: "2024",
      image: "/certifications/hackerrank-js.jpg",
      credentialId: "HackerRank Badge",
      skills: ["JavaScript", "Web Development", "Programming"],
    },
  ]

  return (
    <section id="certifications" ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 scroll-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Certifications & Achievements</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Professional certifications that validate my expertise and commitment to continuous learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <Card
              key={index}
              className="glass-card border-0 group hover:scale-105 hover:shadow-2xl transition-all duration-300 overflow-hidden scroll-scale-in card-hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-40 overflow-hidden bg-muted">
                <img
                  src={cert.image || "/placeholder.svg?height=160&width=400"}
                  alt={cert.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                <Award className="absolute top-4 right-4 h-6 w-6 text-primary" />
              </div>

              <CardContent className="p-6">
                <div className="space-y-3">
                  <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-primary font-medium text-sm">{cert.issuer}</p>
                  <p className="text-muted-foreground text-sm">{cert.date}</p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {cert.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="text-xs text-reveal"
                        style={{ "--stagger-delay": `${skillIndex * 30}ms` } as React.CSSProperties}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                    <span>ID: {cert.credentialId}</span>
                    <ExternalLink className="h-3 w-3 group-hover:text-primary transition-colors cursor-pointer" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
