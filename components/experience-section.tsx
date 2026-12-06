"use client"

import { motion } from "motion/react"
import { BriefcaseBusiness, GraduationCap } from "lucide-react"

const experiences = [
  {
    type: "work",
    title: "Independent Projects",
    company: "Self-directed",
    period: "January 2024 — Present",
    description: "Designing and developing independent projects across web applications, AI-assisted tools, and full-stack product experiences.",
    tags: ["React", "Node.js", "MongoDB", "AI / ML"],
  },
  {
    type: "work",
    title: "Freelance Web Developer",
    company: "Freelance",
    period: "January 2023 — May 2023",
    description: "Delivered remote web development work for client projects, including landing pages and dashboards, with attention to responsive layouts, performance, SEO, and accessibility.",
    tags: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
  },
  {
    type: "education",
    title: "Master of Computer Applications",
    company: "Chandigarh University",
    period: "August 2025 — Present",
    description: "Postgraduate study focused on computer applications, software engineering, data structures, algorithms, and emerging areas such as AI and machine learning.",
    tags: ["Data Structures", "Algorithms", "AI / ML", "Software Engineering"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-[#090b09] py-28">
      <div className="section-shell">
        <div className="mb-16 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
          <div>
            <p className="section-kicker mb-5">04 / The journey</p>
            <h2 className="section-title">Learning by <span className="text-lime-300">building.</span></h2>
          </div>
          <p className="section-copy max-w-md text-sm">A mix of hands-on development, independent exploration, and continued learning.</p>
        </div>
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-6 left-[15px] top-6 w-px bg-white/10 md:left-1/2" />
          {experiences.map((item, index) => {
            const Icon = item.type === "work" ? BriefcaseBusiness : GraduationCap
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .2 }}
                transition={{ duration: .45, delay: index * .08 }}
                className={`relative mb-7 pl-12 last:mb-0 md:w-1/2 md:pl-0 ${index % 2 === 0 ? "md:pr-10" : "md:ml-auto md:pl-10"}`}
              >
                <span className={`absolute left-[7px] top-7 z-10 flex h-4 w-4 items-center justify-center rounded-full border-4 border-[#090b09] bg-lime-300 md:left-auto ${index % 2 === 0 ? "md:right-[-8px]" : "md:left-[-8px]"}`} />
                <div className="portfolio-card rounded-2xl p-6 md:p-7">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.15em] text-lime-300"><Icon size={14}/>{item.type === "work" ? "Experience" : "Education"}</span>
                    <span className="text-right font-mono text-[9px] text-zinc-500">{item.period}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{item.company}</p>
                  <p className="mt-4 text-sm leading-7 text-zinc-400">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{item.tags.map(tag => <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-zinc-400">{tag}</span>)}</div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
