"use client"

import { motion } from "motion/react"
import { Code2, BrainCircuit, Users, Gauge } from "lucide-react"

const values = [
  { icon: Code2, title: "Engineering first", description: "Readable, maintainable software with the details handled properly." },
  { icon: BrainCircuit, title: "Practical AI", description: "Using intelligent systems where they genuinely improve the experience." },
  { icon: Users, title: "Built together", description: "Working openly, communicating clearly, and learning as a team." },
  { icon: Gauge, title: "Thoughtful execution", description: "Responsive, accessible interfaces that feel fast and focused." },
]

export function AboutSection() {
  return (
    <section id="about" className="border-t border-white/[.07] bg-[#0c0f0b] py-28">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="section-kicker mb-5">01 / A little about me</p>
            <h2 className="section-title max-w-md">Curious mind.<br/><span className="text-lime-300">Builder’s mindset.</span></h2>
          </div>
          <div className="max-w-3xl">
            <p className="text-xl leading-relaxed text-zinc-200 md:text-2xl">I’m Yash — a developer who enjoys moving between product thinking, clean engineering, and emerging technology.</p>
            <p className="section-copy mt-6 text-base">Currently pursuing a Master of Computer Applications at Chandigarh University, I enjoy building useful products across full-stack development, AI, and mobile experiences. I care about turning ambitious ideas into clear, usable software — and learning something new with every build.</p>
            <div className="mt-9 flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-[.16em] text-zinc-400">
              <span className="rounded-full border border-white/10 px-4 py-2">Full-stack development</span>
              <span className="rounded-full border border-white/10 px-4 py-2">AI-powered products</span>
              <span className="rounded-full border border-white/10 px-4 py-2">Mobile experiences</span>
            </div>
          </div>
        </div>
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => <motion.article key={value.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45, delay: index * .07 }} className="portfolio-card rounded-2xl p-6">
            <value.icon className="mb-8 text-lime-300" size={22}/>
            <h3 className="text-lg font-semibold text-white">{value.title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{value.description}</p>
          </motion.article>)}
        </div>
      </div>
    </section>
  )
}
