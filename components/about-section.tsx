"use client"

import { motion } from "motion/react"
import { Code2, BrainCircuit, ShieldCheck, Boxes } from "lucide-react"

const strengths = [
  { icon: Code2, title: "Backend engineering", description: "REST API design, data modelling, authentication, access control, and production debugging." },
  { icon: Boxes, title: "Full-stack delivery", description: "End-to-end product work across React, Next.js, Node.js, SQL and NoSQL systems." },
  { icon: BrainCircuit, title: "Applied AI", description: "Practical ML inference, NLP, computer vision, and fault-tolerant AI workflows." },
  { icon: ShieldCheck, title: "Reliability & security", description: "Careful validation, role-based authorization, resilient fallbacks, and maintainable code." },
]

export function AboutSection() {
  return (
    <section id="about" className="border-t border-white/[.07] bg-[#0c0f0b] py-28">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[.78fr_1.22fr]">
          <div>
            <p className="section-kicker mb-5">01 / Profile</p>
            <h2 className="section-title max-w-md">Engineering that<br/><span className="text-lime-300">solves something.</span></h2>
            <div className="mt-9 inline-flex items-center gap-3 border-l-2 border-lime-300 pl-4">
              <span className="font-mono text-3xl font-semibold text-lime-300">Top 15</span>
              <span className="max-w-[150px] text-xs leading-5 text-zinc-400">National Finalist · Intel India</span>
            </div>
          </div>
          <div className="max-w-3xl">
            <p className="text-xl leading-relaxed text-zinc-200 md:text-2xl">I’m Yash Gupta, a Software Engineer and MCA candidate focused on reliable backend APIs, scalable full-stack web applications, and fault-tolerant AI systems.</p>
            <p className="section-copy mt-6 text-base">My work moves across Java, JavaScript, Python, React, Node.js, and SQL/NoSQL data modelling. I enjoy owning the full engineering loop—from understanding a problem and shaping the architecture to building, testing, debugging, and refining a working product.</p>
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              <div className="border-t border-white/10 pt-3"><p className="font-mono text-[9px] uppercase tracking-[.15em] text-zinc-500">Currently</p><p className="mt-2 text-sm text-zinc-200">MCA Candidate</p></div>
              <div className="border-t border-white/10 pt-3"><p className="font-mono text-[9px] uppercase tracking-[.15em] text-zinc-500">Graduation</p><p className="mt-2 text-sm text-zinc-200">April 2027 (Expected)</p></div>
              <div className="border-t border-white/10 pt-3"><p className="font-mono text-[9px] uppercase tracking-[.15em] text-zinc-500">Based in</p><p className="mt-2 text-sm text-zinc-200">Rourkela, Odisha</p></div>
            </div>
          </div>
        </div>
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((item, index) => <motion.article key={item.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45, delay: index * .07 }} className="portfolio-card rounded-2xl p-6">
            <item.icon className="mb-8 text-lime-300" size={22}/>
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{item.description}</p>
          </motion.article>)}
        </div>
      </div>
    </section>
  )
}
