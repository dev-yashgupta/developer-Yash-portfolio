"use client"

import { motion } from "motion/react"
import { BriefcaseBusiness, GraduationCap, BookOpen } from "lucide-react"

const internships = [
  {
    title: "AI Pioneers Intern — Machine Learning (BFSI Track)",
    company: "YuvaIntern · Virtual",
    period: "Nov 2026 — Present",
    note: "Expected completion: February 2027",
    description: "Building applied machine-learning workflows for the Banking, Financial Services, and Insurance domain. Working with structured financial datasets, preprocessing and analysis, predictive model training, and iterative validation against accuracy and error-rate benchmarks.",
    tags: ["Python", "Data Preprocessing", "Supervised ML", "BFSI"],
  },
  {
    title: "Data Science with Python Analyst Intern",
    company: "Virtual Internship",
    period: "Nov 2026 — Present",
    note: "Expected completion: December 2026",
    description: "Developing modular Python pipelines for preprocessing, exploratory data analysis, and automated metric reporting. Translating quantitative findings into concise technical documentation and reproducible scripts.",
    tags: ["Python", "Pandas", "EDA", "Data Pipelines"],
  },
]

const education = [
  { title: "Master of Computer Applications (MCA)", school: "Chandigarh University · Mohali, India", period: "June 2025 — April 2027 (Expected)", detail: "Postgraduate study in computer applications, software engineering, and applied computing." },
  { title: "Bachelor of Science — Mathematics", school: "College of Arts, Science and Technology · Odisha, India", period: "December 2021 — February 2025", detail: "Undergraduate degree in Mathematics." },
  { title: "Post Graduate Diploma in Computer Applications (PGDCA)", school: "Completed", period: "Completed", detail: "Postgraduate diploma in computer applications." },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-[#090b09] py-28">
      <div className="section-shell">
        <div className="mb-16 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
          <div><p className="section-kicker mb-5">04 / The journey</p><h2 className="section-title">Learning, then<br/><span className="text-lime-300">shipping.</span></h2></div>
          <p className="section-copy max-w-md text-sm">Internship work, formal study, and hands-on engineering—each adding another layer to the way I build.</p>
        </div>

        <div className="mb-20">
          <div className="mb-7 flex items-center gap-3"><BriefcaseBusiness size={17} className="text-lime-300"/><p className="section-kicker">Internship experience</p></div>
          <div className="grid gap-4 lg:grid-cols-2">
            {internships.map((item, index) => <motion.article key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: index * .08 }} className="portfolio-card rounded-2xl p-6 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3"><span className="font-mono text-[10px] uppercase tracking-[.15em] text-lime-300">{item.period}</span><span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[9px] text-zinc-500">{item.note}</span></div>
              <h3 className="mt-5 text-xl font-semibold leading-snug text-white">{item.title}</h3><p className="mt-2 text-sm text-zinc-500">{item.company}</p>
              <p className="mt-5 text-sm leading-7 text-zinc-400">{item.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">{item.tags.map(tag => <span key={tag} className="project-tech-tag">{tag}</span>)}</div>
            </motion.article>)}
          </div>
        </div>

        <div>
          <div className="mb-7 flex items-center gap-3"><GraduationCap size={18} className="text-lime-300"/><p className="section-kicker">Education</p></div>
          <div className="grid gap-3 lg:grid-cols-3">
            {education.map((item, index) => <motion.article key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .06 }} className="portfolio-card rounded-2xl p-6">
              <BookOpen size={18} className="mb-7 text-lime-300"/>
              <p className="font-mono text-[9px] uppercase tracking-[.14em] text-zinc-500">{item.period}</p>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-5 text-lime-200/80">{item.school}</p>
              <p className="mt-4 text-xs leading-6 text-zinc-500">{item.detail}</p>
            </motion.article>)}
          </div>
        </div>
      </div>
    </section>
  )
}
