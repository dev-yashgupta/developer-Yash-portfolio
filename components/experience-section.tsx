import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, GraduationCap } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
    {
      type: "work",
      title: "Self Project",
      company: "Self",
      period: "January 2024 - Present",
      description:
        "A new platform of short videos with login, profile, discovery, and notification features. Created a vibrant platform for short video sharing, integrating multiple features and ensuring a seamless user experience.",
      technologies: ["JavaScript", "React", "Node.js", "MongoDB"],
    },
    {
      type: "work",
      title: "Freelance Web Developer",
      company: "Freelance",
      period: "January 2023 - May 2023",
      description:
        "Remote web development services, focusing on various client projects. Built landing pages and simple dashboards for 3 clients. Optimized front-end performance and mobile responsiveness. Improved SEO and accessibility standards.",
      technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    },
    {
      type: "education",
      title: "Master in Computer Application",
      company: "Chandigarh University",
      period: "August 2025 - Present",
      description:
        "Pursuing Master's degree in Computer Application, focusing on advanced software engineering, AI, and modern development practices.",
      technologies: ["Data Structures", "Algorithms", "AI/ML", "Software Engineering"],
    },
  ]

  return (
    <section id="experience" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Experience & Education</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            My professional journey and educational background
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-0.5" />

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-2 z-10 flex items-center justify-center">
                  {exp.type === "work" ? (
                    <Briefcase className="h-2 w-2 text-primary-foreground" />
                  ) : (
                    <GraduationCap className="h-2 w-2 text-primary-foreground" />
                  )}
                </div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                  <Card className="glass-card border-0">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        {exp.type === "work" ? (
                          <Briefcase className="h-5 w-5 text-primary" />
                        ) : (
                          <GraduationCap className="h-5 w-5 text-primary" />
                        )}
                        <span className="text-sm text-muted-foreground">{exp.period}</span>
                      </div>

                      <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                      <p className="text-primary font-medium mb-3">{exp.company}</p>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
