"use client"

import { motion } from "motion/react"
import { Award, Code2, ShieldCheck, BrainCircuit, Cloud } from "lucide-react"

const credentials = [
  { icon: Cloud, category: "CLOUD / AI", name: "AWS Academy Graduate", detail: "Generative AI Foundations" },
  { icon: BrainCircuit, category: "AI / ENGINEERING", name: "Intel Digital Readiness Program", detail: "AI for Future Workforce" },
  { icon: Code2, category: "DEVELOPER TOOLS", name: "Claude Code in Action", detail: "Anthropic" },
  { icon: BrainCircuit, category: "AI / DATA", name: "Introduction to Natural Language Processing", detail: "NLP foundations" },
  { icon: BrainCircuit, category: "AI / DATA", name: "Computer Vision 101", detail: "Computer vision fundamentals" },
  { icon: BrainCircuit, category: "AI / DATA", name: "Introduction to Data Science", detail: "Data science foundations" },
  { icon: BrainCircuit, category: "AI / DATA", name: "Artificial Intelligence Primer", detail: "AI fundamentals" },
  { icon: ShieldCheck, category: "CYBERSECURITY", name: "CyberPeace First Responders & Myth Busters", detail: "Deepfake and misinformation mitigation" },
  { icon: ShieldCheck, category: "CYBERSECURITY", name: "CyberStrike Capture the Flag", detail: "Cybersecurity challenge" },
  { icon: Code2, category: "ENGINEERING", name: "Code.js Workshop", detail: "Developer workshop" },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="bg-[#090b09] py-28">
      <div className="section-shell">
        <div className="mb-14">
          <p className="section-kicker mb-5">06 / Continuous learning</p>
          <h2 className="section-title">Credentials that<br/><span className="text-lime-300">keep me curious.</span></h2>
          <p className="section-copy mt-5 max-w-2xl text-sm">Training and credentials across cloud, applied AI, software engineering, and cybersecurity.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((item, index) => <motion.article key={item.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ delay: (index % 3) * .05 }} className="portfolio-card flex min-h-[155px] gap-4 rounded-2xl p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-300/10 text-lime-300"><item.icon size={18}/></span>
            <div><p className="font-mono text-[9px] uppercase tracking-[.16em] text-lime-300">{item.category}</p><h3 className="mt-2 text-sm font-semibold leading-5 text-white">{item.name}</h3><p className="mt-2 text-xs leading-5 text-zinc-500">{item.detail}</p></div>
          </motion.article>)}
        </div>
        <div className="mt-12 border-t border-white/10 pt-7">
          <p className="section-kicker mb-4">Languages</p>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-300">English <span className="text-zinc-500">/ Proficient</span></span>
            <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-300">Hindi <span className="text-zinc-500">/ Native</span></span>
            <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-300">Odia <span className="text-zinc-500">/ Native</span></span>
          </div>
        </div>
      </div>
    </section>
  )
}
