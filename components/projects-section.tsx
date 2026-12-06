"use client"

import { motion } from "motion/react"
import { ArrowUpRight, Github } from "lucide-react"

const projects = [
  {
    title: "TikTok India",
    category: "FULL-STACK",
    description: "A short-video sharing platform with account, profile, discovery, and notification experiences.",
    image: "/projects/tiktok-india.jpg",
    stack: ["React", "Node.js", "MongoDB", "JavaScript"],
    href: "https://github.com/dev-yashgupta/TikTok-India",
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

export function ProjectsSection() {
  return (
    <section id="projects" className="border-y border-white/[.07] bg-[#0c0f0b] py-28">
      <div className="section-shell">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-kicker mb-5">03 / Selected work</p>
            <h2 className="section-title">Ideas into <span className="text-lime-300">reality.</span></h2>
          </div>
          <a href="https://github.com/dev-yashgupta" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-lime-300">
            More on GitHub <ArrowUpRight size={16}/>
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .12 }}
              transition={{ duration: .5, delay: (index % 2) * .08 }}
              className="portfolio-card group overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#151a13]">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[9px] tracking-[.16em] text-lime-200 backdrop-blur">
                  {project.category}
                </span>
                <a aria-label={`View ${project.title} on GitHub`} href={project.href} target="_blank" rel="noreferrer" className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-lime-300 text-black transition hover:scale-110">
                  <ArrowUpRight size={18}/>
                </a>
              </div>
              <div className="p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
                  <Github className="mt-1 shrink-0 text-zinc-500" size={18}/>
                </div>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-zinc-400">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1">
                  {project.stack.map(item => <span key={item} className="font-mono text-[10px] text-zinc-500">{item}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
