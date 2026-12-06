"use client"

import { motion, useReducedMotion } from "motion/react"
import { ArrowDownRight, ArrowUpRight, Braces, Github, Linkedin, Mail, Sparkles } from "lucide-react"

export function HeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="portfolio-hero relative flex min-h-[900px] items-center overflow-hidden px-5 pb-20 pt-32 md:min-h-screen"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`)
        event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`)
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--pointer-x", "54%")
        event.currentTarget.style.setProperty("--pointer-y", "44%")
      }}
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-noise pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-orb pointer-events-none absolute -right-24 top-24 h-[30rem] w-[30rem] rounded-full" aria-hidden="true" />

      <div className="hero-layout relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-16">
        <div className="hero-copy">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .55 }}
            className="hero-availability mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.035] px-4 py-2 font-mono text-[10px] uppercase tracking-[.18em] text-zinc-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-300" />
            </span>
            Open to interesting opportunities
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .08 }}
            className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[.25em] text-lime-300"
          >
            <span className="h-px w-9 bg-lime-300/70" />
            YASH GUPTA <span className="text-zinc-600">/</span> DIGITAL BUILDER
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7, delay: .14 }}
            className="hero-title max-w-[900px] font-semibold"
          >
            <span className="hero-title-line">I build what</span>
            <span className="hero-title-line hero-title-outline">I wish</span>
            <span className="hero-title-line hero-title-accent">existed<span className="hero-period">.</span></span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .24 }}
            className="mt-8 max-w-[620px] text-base leading-8 text-zinc-400 md:text-lg"
          >
            Full-stack developer and AI-focused builder exploring the space between useful software and new ideas — turning curiosity into products people can actually use.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .32 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="lime-button inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold">
              Explore selected work <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="outline-button inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-medium">
              Start a conversation <ArrowDownRight size={17} />
            </a>
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 text-zinc-500">
            <a aria-label="GitHub" href="https://github.com/dev-yashgupta" target="_blank" rel="noreferrer" className="social-link"><Github size={18}/></a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/developer-yash/" target="_blank" rel="noreferrer" className="social-link"><Linkedin size={18}/></a>
            <a aria-label="Email" href="mailto:yashgupta9437@gmail.com" className="social-link"><Mail size={18}/></a>
            <span className="hidden h-px w-12 bg-white/15 sm:block" />
            <span className="font-mono text-[9px] uppercase tracking-[.2em]">India · Working everywhere</span>
          </div>

          <div className="hero-focus-row mt-12 grid max-w-[660px] grid-cols-3 gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="hero-focus-label">01 / BUILD</p>
              <p className="hero-focus-value">Full-stack</p>
            </div>
            <div>
              <p className="hero-focus-label">02 / EXPLORE</p>
              <p className="hero-focus-value">Applied AI</p>
            </div>
            <div>
              <p className="hero-focus-label">03 / CREATE</p>
              <p className="hero-focus-value">Digital products</p>
            </div>
          </div>
        </div>

        <div className="hero-art relative mx-auto w-full max-w-[470px]">
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div className="hero-art-crosshair hero-art-crosshair-one" aria-hidden="true" />
          <div className="hero-art-crosshair hero-art-crosshair-two" aria-hidden="true" />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: .92, rotate: 5, y: 24 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
            transition={{ duration: .85, delay: .2, type: "spring", stiffness: 75, damping: 18 }}
            className="hero-portrait-shell relative"
          >
            <div className="hero-portrait-window relative overflow-hidden">
              <img
                src="/software-engineer-headshot.png"
                alt="Portrait of Yash Gupta"
                className="hero-portrait-image absolute inset-0 h-full w-full object-cover"
              />
              <div className="hero-portrait-wash absolute inset-0" />
              <div className="hero-portrait-topline absolute left-5 right-5 top-5 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-2 font-mono text-[9px] uppercase tracking-[.16em] text-white backdrop-blur">
                  <Sparkles size={12} className="text-lime-300"/> Building with purpose
                </span>
                <span className="font-mono text-[9px] text-white/70">YG — 001</span>
              </div>
              <div className="hero-portrait-caption absolute bottom-0 left-0 right-0 p-6">
                <p className="font-mono text-[9px] uppercase tracking-[.28em] text-lime-300">Developer / Creator</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-white">Yash Gupta<span className="text-lime-300">.</span></p>
                <p className="mt-1 text-sm text-zinc-300">Code, creativity & a little curiosity.</p>
              </div>
            </div>
            <div className="flex items-center justify-between px-2 pb-1 pt-4 font-mono text-[9px] uppercase tracking-[.2em] text-zinc-500">
              <span>Personal archive / 2026</span><span>001 — 006</span>
            </div>
          </motion.div>

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -9, 0], rotate: [-5, -3, -5] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="hero-float-chip hero-float-code"
          >
            <span className="hero-chip-icon"><Braces size={17}/></span>
            <span><small>THINK / MAKE</small><strong>Ideas → Interfaces</strong></span>
          </motion.div>

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 8, 0], rotate: [4, 6, 4] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: .4 }}
            className="hero-float-chip hero-float-stack"
          >
            <small>MY CREATIVE STACK</small>
            <div><span>React</span><span>Python</span><span>Flutter</span></div>
          </motion.div>

          <div className="hero-vertical-note" aria-hidden="true">DESIGN <i/> DEVELOP <i/> DELIVER</div>
          <div className="hero-index-mark" aria-hidden="true">01</div>
        </div>
      </div>

      <div className="hero-bottom-rail pointer-events-none absolute bottom-0 left-0 right-0 hidden items-center justify-between px-8 pb-5 pt-3 font-mono text-[9px] uppercase tracking-[.22em] text-zinc-600 lg:flex">
        <span>Scroll to explore</span><span>Portfolio / Independent practice</span><span>Scroll ↓</span>
      </div>
    </section>
  )
}
