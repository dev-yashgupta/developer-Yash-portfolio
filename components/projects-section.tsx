"use client"

import type { ReactNode } from "react"
import { motion } from "motion/react"
import { ArrowUpRight, Github } from "lucide-react"

const projects = [
  {
    title: "Short-X",
    category: "FULL-STACK / SOCIAL VIDEO",
    description: "A short-form video and episodic storytelling platform built for responsive playback, real-time user interactions, and creator engagement. Includes AI-driven content discovery and personalized feed recommendations.",
    image: "/projects/tiktok-india.jpg",
    stack: ["React", "Node.js", "Express.js", "REST APIs", "Real-time"],
    href: "https://github.com/dev-yashgupta/short-x",
    live: "https://gg-shortx.vercel.app",
    featuredLabel: "SHORT-X / PLATFORM",
  },
  {
    title: "HealthBridge AI",
    category: "APPLIED AI / HEALTH TECH",
    description: "A multi-role healthcare platform connecting citizens, ASHA workers, doctors, and clinical sub-centres in a secure, role-gated ecosystem. Its symptom-analysis pipeline cascades from Groq to BERT to a keyword fallback, with multilingual support across 1,082+ diseases.",
    image: "/3d-neural-network-visualization-with-nodes-and-con.jpg",
    stack: ["Python", "React", "Groq", "BERT", "RBAC"],
    href: "https://github.com/dev-yashgupta/helthbridge-ai",
    live: "https://health-bridge-ai.vercel.app",
  },
  {
    title: "LuxeCommerce",
    category: "FULL-STACK / E-COMMERCE",
    description: "An end-to-end commerce platform with catalog seeding, cart state management, checkout workflows, JWT authentication, and a role-protected admin dashboard. Built around modular REST APIs and structured MongoDB schemas.",
    image: "/modern-ecommerce-interface.png",
    stack: ["JavaScript", "React", "Node.js", "Express.js", "MongoDB", "JWT"],
    href: "https://github.com/dev-yashgupta/luxecommerce",
    live: "https://luxecommerce-8kpr.onrender.com",
  },
  {
    title: "OptiLeave",
    category: "BACKEND / ENTERPRISE",
    description: "An enterprise leave-management and access-control system with Employee, Manager, and Admin roles, facial verification, real-time calendar synchronization, and automated email notifications.",
    image: "/task-management-dashboard.png",
    stack: ["Node.js", "JWT", "RBAC", "Face Recognition", "Real-time Calendar"],
    href: "https://github.com/dev-yashgupta/OptiLeave",
  },
]

const academicProjects = [
  { title: "AR Shop", description: "Flutter AR shopping app for placing furniture in a room, trying glasses virtually, and viewing interactive 3D products.", stack: "Flutter · AR · 3D", href: "https://github.com/dev-yashgupta/AR-Shop", image: "/iot-dashboard-with-analytics-charts-and-device-mon.jpg" },
  { title: "CodeLearn", description: "Interactive learning website for university students to practise HTML, CSS, and JavaScript through hands-on lessons.", stack: "HTML · CSS · JavaScript", href: "https://github.com/dev-yashgupta/CodeLearn", image: "/ai-code-assistant-interface-with-syntax-highlighti.jpg", live: "https://codelearnpk.netlify.app" },
  { title: "Interview AI App", description: "Offline video-interview application with face-based student authentication, behaviour analysis, and PDF report generation.", stack: "Python · Computer Vision · Desktop", href: "https://github.com/dev-yashgupta/AI-interview-exam", image: "/computer-vision-api-interface-with-image-recogniti.jpg" },
  { title: "VAC Course Registration", description: "Student and admin portals with session-based authentication and a course-approval workflow.", stack: "Full-stack · Authentication", href: "https://github.com/dev-yashgupta/vac-course", image: "/api-documentation-interface.jpg" },
  { title: "AI Tournaments Manager", description: "Python and Tkinter application for tournament generation, classical AI algorithms, bracket visualisation, and decision trees.", stack: "Python · Tkinter · Classical AI", href: "https://github.com/dev-yashgupta/AI-Tournaments-Manager", image: "/quantum-computing-simulator-with-circuit-diagrams.jpg" },
]

function CardSpotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <article className={`project-spotlight portfolio-card group relative overflow-hidden rounded-2xl ${className}`}
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`)
        event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`)
      }}>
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
          <div><p className="section-kicker mb-5">03 / Selected work</p><h2 className="section-title">Built to make<br/><span className="text-lime-300">an impact.</span></h2></div>
          <a href="https://github.com/dev-yashgupta" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-lime-300">More on GitHub <ArrowUpRight size={16}/></a>
        </div>

        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55 }}>
          <CardSpotlight className="project-featured">
            <div className="project-featured-image relative overflow-hidden">
              <img src={featured.image} alt={`${featured.title} project preview`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"/>
              <div className="project-image-overlay absolute inset-0"/>
              <span className="project-image-index absolute left-5 top-5 font-mono text-[10px] tracking-[.18em]">FEATURED BUILD / 01</span>
              <span className="project-image-corner absolute bottom-5 right-5 font-mono text-[9px] tracking-[.18em]">{featured.featuredLabel}</span>
            </div>
            <div className="project-featured-copy flex flex-col justify-between p-7 md:p-9 lg:p-11">
              <div>
                <div className="mb-6 flex items-center gap-3"><span className="h-px w-7 bg-lime-300"/><p className="section-kicker">{featured.category}</p></div>
                <h3 className="text-3xl font-semibold tracking-[-.05em] text-white md:text-5xl">{featured.title}<span className="text-lime-300">.</span></h3>
                <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-400">{featured.description}</p>
              </div>
              <div>
                <div className="my-7 flex flex-wrap gap-2">{featured.stack.map(item => <span key={item} className="project-tech-tag">{item}</span>)}</div>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  <a href={featured.href} target="_blank" rel="noreferrer" className="project-source-link inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.18em] text-lime-300"><Github size={14}/> GitHub <ArrowUpRight size={16}/></a>
                  {featured.live && <a href={featured.live} target="_blank" rel="noreferrer" className="project-source-link inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.18em] text-lime-300">Live product <ArrowUpRight size={16}/></a>}
                </div>
              </div>
            </div>
          </CardSpotlight>
        </motion.div>

        <div className="project-grid mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {rest.map((project, index) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .45, delay: (index % 2) * .06 }}>
              <CardSpotlight className="project-small h-full">
                <div className="project-small-image relative overflow-hidden">
                  <img src={project.image} alt={`${project.title} project preview`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"/>
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-[9px] tracking-[.12em] text-lime-200 backdrop-blur">{project.category}</span>
                </div>
                <div className="flex h-full flex-col p-5">
                  <h3 className="text-xl font-semibold tracking-tight text-white">{project.title}</h3>
                  <p className="mt-3 flex-1 text-xs leading-6 text-zinc-400">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{project.stack.map(item => <span key={item} className="project-tech-tag">{item}</span>)}</div>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-4">
                    <a href={project.href} target="_blank" rel="noreferrer" className="project-source-link inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.15em] text-lime-300"><Github size={13}/> Source</a>
                    {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="project-source-link inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.15em] text-lime-300">Live <ArrowUpRight size={13}/></a>}
                  </div>
                </div>
              </CardSpotlight>
            </motion.div>
          ))}
        </div>

        <div className="mt-24">
          <div className="mb-8 flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
            <div><p className="section-kicker mb-3">Academic & experimental builds</p><h3 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">More things I’ve made<span className="text-lime-300">.</span></h3></div>
            <p className="max-w-md text-xs leading-6 text-zinc-500">Smaller explorations in mobile, education, computer vision, and classical AI.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {academicProjects.map((project, index) => (
              <motion.a key={project.title} href={project.href} target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ delay: index * .04 }} className="academic-project group flex gap-4 rounded-xl border border-white/10 bg-white/[.02] p-4 transition hover:border-lime-300/40 hover:bg-lime-300/[.035]">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#171b15]"><img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover opacity-70 transition group-hover:scale-105 group-hover:opacity-100"/></div>
                <div className="min-w-0"><h4 className="text-sm font-semibold text-white">{project.title}<ArrowUpRight className="ml-1 inline text-lime-300" size={13}/></h4><p className="mt-1 text-xs leading-5 text-zinc-500">{project.description}</p><p className="mt-2 font-mono text-[9px] uppercase tracking-wide text-zinc-600">{project.stack}</p></div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
