"use client"

import { motion } from "motion/react"
import { Code2, Database, Cloud, BrainCircuit, Smartphone, Terminal, ShieldCheck } from "lucide-react"

const groups = [
  { icon: Code2, title: "Languages", tags: ["Java", "JavaScript (ES6+)", "Python", "C", "C++", "Kotlin", "SQL", "HTML5", "CSS3"] },
  { icon: Terminal, title: "Core CS & Engineering", tags: ["Data Structures & Algorithms", "OOP", "System Design", "HTTP", "REST API Design", "Debugging", "Code Reviews", "Agile"] },
  { icon: Database, title: "Backend & Databases", tags: ["Node.js", "Express.js", "WebSockets", "WebRTC", "MongoDB", "MySQL", "JWT", "RBAC", "Schema Design"] },
  { icon: Smartphone, title: "Frontend & Mobile", tags: ["React.js", "Next.js", "Tailwind CSS", "Flutter", "React Native", "Responsive Web Design"] },
  { icon: Cloud, title: "Cloud, DevOps & Tools", tags: ["Git", "GitHub", "Docker", "Postman", "AWS", "Claude Code", "Ollama"] },
  { icon: BrainCircuit, title: "AI & Machine Learning", tags: ["ML Inference", "NLP", "BERT", "Computer Vision", "Local LLM Deployment", "Prompt Engineering"] },
  { icon: ShieldCheck, title: "Security & Reliability", tags: ["JWT Authentication", "Role-Based Access Control", "Fault-tolerant Fallbacks", "API Validation"] },
]

export function SkillsSection() {
  return (
    <section id="skills" className="bg-[#090b09] py-28">
      <div className="section-shell">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="section-kicker mb-5">02 / Technical range</p><h2 className="section-title">The tools behind<br/><span className="text-lime-300">the work.</span></h2></div>
          <p className="section-copy max-w-md text-sm">A practical engineering toolkit spanning backend systems, full-stack delivery, mobile, cloud, and applied AI.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => <motion.article key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: index * .05 }} className="portfolio-card rounded-2xl p-6">
            <div className="mb-6 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300/10 text-lime-300"><group.icon size={20}/></span><h3 className="font-semibold text-white">{group.title}</h3></div>
            <div className="flex flex-wrap gap-2">{group.tags.map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/[.025] px-3 py-1.5 text-xs text-zinc-400">{tag}</span>)}</div>
          </motion.article>)}
        </div>
      </div>
    </section>
  )
}
