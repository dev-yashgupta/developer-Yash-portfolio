"use client"

import { motion } from "motion/react"
import { Code2, Database, Cloud, BrainCircuit, Smartphone, Wrench } from "lucide-react"

const groups = [
  { icon: Code2, title: "Frontend", tags: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
  { icon: Database, title: "Backend", tags: ["Node.js", "Express", "Python", "Java", "REST APIs", "GraphQL"] },
  { icon: Database, title: "Data & Storage", tags: ["MongoDB", "PostgreSQL", "MySQL", "Firebase", "Supabase", "Redis"] },
  { icon: BrainCircuit, title: "AI & Data", tags: ["Gemini API", "Machine Learning", "NLP", "Computer Vision", "Data Science"] },
  { icon: Smartphone, title: "App Development", tags: ["Flutter", "Dart", "React Native", "Android"] },
  { icon: Cloud, title: "Tools & Cloud", tags: ["Git", "GitHub", "Docker", "AWS", "Vercel", "CI / CD"] },
]

export function SkillsSection() {
  return (
    <section id="skills" className="bg-[#090b09] py-28">
      <div className="section-shell">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="section-kicker mb-5">02 / The toolkit</p><h2 className="section-title">Tools of the trade<span className="text-lime-300">.</span></h2></div>
          <p className="section-copy max-w-md text-sm">A flexible stack for taking ideas from first sketch to a working product.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => <motion.article key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: index * .06 }} className="portfolio-card rounded-2xl p-6">
            <div className="mb-6 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300/10 text-lime-300"><group.icon size={20}/></span><h3 className="font-semibold text-white">{group.title}</h3></div>
            <div className="flex flex-wrap gap-2">{group.tags.map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/[.025] px-3 py-1.5 text-xs text-zinc-400">{tag}</span>)}</div>
          </motion.article>)}
        </div>
      </div>
    </section>
  )
}
