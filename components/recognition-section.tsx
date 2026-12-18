"use client"

import { motion } from "motion/react"
import { Award, Flag, Trophy, Users, Presentation } from "lucide-react"

const achievements = [
  { icon: Trophy, title: "Top 15 National Finalist", organization: "Intel Digital Readiness Program · Intel India", description: "Selected among the top 15 student projects nationwide for applied AI engineering and real-world feasibility.", year: "NATIONAL RECOGNITION" },
  { icon: Flag, title: "Team Lead — Build for Bharat 2026", organization: "National Innovation Challenge", description: "Led end-to-end system architecture, milestone scoping, and rapid prototyping for the challenge.", year: "TEAM LEAD" },
  { icon: Users, title: "Team Lead — TechnoMania 2.0", organization: "24-hour offline hackathon", description: "Directed task prioritisation, real-time debugging, and delivery for an Integrated Autonomy and Deep Learning challenge.", year: "24-HOUR HACKATHON" },
  { icon: Users, title: "Team Lead — Code Relay 2.0", organization: "AI Fest 2026 · Chandigarh University", description: "Coordinated sprint-style problem solving, code integration, and peer code reviews.", year: "TEAM LEAD" },
  { icon: Presentation, title: "Product Pitch Participant — Algo Arena ’26", organization: "DCSA IT Fest", description: "Presented a software product’s architecture, feasibility, and potential user impact.", year: "PRODUCT PITCH" },
]

export function RecognitionSection() {
  return (
    <section id="recognition" className="border-y border-white/[.07] bg-[#0c0f0b] py-28">
      <div className="section-shell">
        <div className="mb-14 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
          <div><p className="section-kicker mb-5">05 / Recognition & leadership</p><h2 className="section-title">Good work is<br/><span className="text-lime-300">a team sport.</span></h2></div>
          <p className="section-copy max-w-md text-sm">National-level recognition, team leadership, hackathon delivery, and product communication.</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {achievements.map((item, index) => <motion.article key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: index * .05 }} className={`recognition-card portfolio-card rounded-2xl p-6 ${index === 0 ? "md:col-span-2 md:flex md:items-center md:gap-8" : ""}`}>
            <div className="mb-5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-300/10 text-lime-300 md:mb-0"><item.icon size={20}/></div>
            <div className="min-w-0"><p className="font-mono text-[9px] uppercase tracking-[.18em] text-lime-300">{item.year}</p><h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3><p className="mt-1 text-xs text-zinc-500">{item.organization}</p><p className="mt-3 text-sm leading-6 text-zinc-400">{item.description}</p></div>
            {index === 0 && <Award className="ml-auto hidden shrink-0 text-lime-300/25 md:block" size={58}/>}
          </motion.article>)}
        </div>
      </div>
    </section>
  )
}
