"use client"

import type { ReactNode } from "react"
import { motion } from "motion/react"
import { ArrowUpRight, Github } from "lucide-react"

const projects = [
  {
    title: "ShortX",
    category: "FULL-STACK / SOCIAL",
    description: "A short-video sharing platform with account, profile, discovery, and notification experiences.",
    image: "/projects/tiktok-india.jpg",
    stack: ["React", "Node.js", "MongoDB", "JavaScript"],
    href: "https://github.com/dev-yashgupta/short-x",
  },
  {
    title: "Sofia — AI Assistant",
    category: "AI / PRODUCT",
    description: "A personal AI assistant project exploring technical research, programming support, and cybersecurity topics.",
    image: "/projects/sofia-ai.jpg",
    stack: ["Python", "AI/ML", "NLP"],
    href: "https://github.com/dev-yashgupta/Sofia---Advanced-AI-Assistant",
  },
  {
    title: "Basti Ki Pathshala",
    category: "SOCIAL IMPACT",
    description: "A web platform for an education-focused initiative, designed to support community, volunteer, and donation journeys.",
    image: "/projects/basti-pathshala.jpg",
    stack: ["EJS", "Node.js", "Express", "MongoDB"],
    href: "https://github.com/dev-yashgupta/Basti-Ki-Pathshala-Foundation",
  },
  {
    title: "TikTok India — Landing Page",
    category: "WEB DESIGN",
    description: "A responsive product landing page concept centred on clear storytelling and visual presentation.",
    image: "/projects/tiktok-landing.jpg",
    stack: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/dev-yashgupta/Tiktok-India-landing-page",
  },
  {
    title: "PulseFlow",
    category: "AI ANALYTICS",
    description: "An analytics product concept connecting employee wellbeing signals with team and business outcomes.",
    image: "/projects/pulseflow.jpg",
    stack: ["Next.js", "TypeScript", "Analytics"],
    href: "https://github.com/dev-yashgupta/pulseFlow",
  },
]

function CardSpotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <article
      className={`project-spotlight portfolio-card group relative overflow-hidden rounded-2xl ${className}`}
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`)
        event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`)
      }}
    >
      {children}
    </article>
  )
}

export function ProjectsSection() {
  const [featured, ...rest] = projects

  return (
    <section id="projects" className="border-y border-white/[.07] bg-[#0c0f0b] py-28">
      <div className="section-shell">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-kicker mb-5">03 / Selected work</p>
            <h2 className="section-title">Proof is in the <span className="text-lime-300">making.</span></h2>
          </div>
          <a href="https://github.com/dev-yashgupta" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-lime-300">
            More experiments on GitHub <ArrowUpRight size={16}/>
          </a>
        </div>

        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55 }}>
          <CardSpotlight className="project-featured">
            <div className="project-featured-image relative overflow-hidden">
              <img src={featured.image} alt={`${featured.title} preview`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"/>
              <div className="project-image-overlay absolute inset-0"/>
              <span className="project-image-index absolute left-5 top-5 font-mono text-[10px] tracking-[.18em]">FEATURED BUILD / 01</span>
              <span className="project-image-corner absolute bottom-5 right-5 font-mono text-[9px] tracking-[.18em]">SHORTX / APP</span>
            </div>
            <div className="project-featured-copy flex flex-col justify-between p-7 md:p-9 lg:p-11">
              <div>
                <div className="mb-6 flex items-center gap-3"><span className="h-px w-7 bg-lime-300"/><p className="section-kicker">{featured.category}</p></div>
                <h3 className="text-3xl font-semibold tracking-[-.05em] text-white md:text-5xl">{featured.title}<span className="text-lime-300">.</span></h3>
                <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-400">{featured.description}</p>
              </div>
              <div>
                <div className="my-7 flex flex-wrap gap-2">{featured.stack.map(item => <span key={item} className="project-tech-tag">{item}</span>)}</div>
                <a href={featured.href} target="_blank" rel="noreferrer" className="project-source-link inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.18em] text-lime-300">
                  Explore the repository <ArrowUpRight size={16}/>
                </a>
              </div>
            </div>
          </CardSpotlight>
        </motion.div>

        <div className="project-grid mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {rest.map((project, index) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .45, delay: (index % 2) * .06 }}>
              <CardSpotlight className="project-small h-full">
                <div className="project-small-image relative overflow-hidden">
                  <img src={project.image} alt={`${project.title} preview`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"/>
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-[9px] tracking-[.12em] text-lime-200 backdrop-blur">{project.category}</span>
                </div>
                <div className="flex h-full flex-col p-5">
                  <h3 className="text-xl font-semibold tracking-tight text-white">{project.title}</h3>
                  <p className="mt-3 flex-1 text-xs leading-6 text-zinc-400">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{project.stack.map(item => <span key={item} className="project-tech-tag">{item}</span>)}</div>
                  <a href={project.href} target="_blank" rel="noreferrer" className="project-source-link mt-6 inline-flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-[9px] uppercase tracking-[.15em] text-lime-300">
                    <Github size={13}/> View source <ArrowUpRight size={13}/>
                  </a>
                </div>
              </CardSpotlight>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
