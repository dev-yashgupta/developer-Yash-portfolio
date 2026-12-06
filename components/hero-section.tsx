"use client"

import { motion, useReducedMotion } from "motion/react"
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from "lucide-react"

export function HeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="home" className="portfolio-hero relative flex min-h-[92svh] items-center overflow-hidden px-5 pb-20 pt-32 md:min-h-screen">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-orb pointer-events-none absolute -right-24 top-24 h-[28rem] w-[28rem] rounded-full" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.3fr_.7fr]">
        <div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .55 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.035] px-4 py-2 font-mono text-[11px] uppercase tracking-[.18em] text-zinc-300"
          >
            <span className="h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_12px_#bef264]" />
            Available for opportunities
          </motion.div>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .08 }}
            className="mb-5 font-mono text-sm tracking-[.22em] text-lime-300"
          >
            HELLO, I’M YASH GUPTA<span className="animate-pulse">_</span>
          </motion.p>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7, delay: .14 }}
            className="max-w-5xl text-[clamp(3.6rem,9vw,8.4rem)] font-semibold leading-[.91] tracking-[-.075em]"
          >
            I build things
            <br />
            <span className="hero-accent">for the</span> real
            <br />
            <span className="hero-accent">world.</span>
          </motion.h1>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .24 }}
            className="mt-8 max-w-2xl text-base leading-8 text-zinc-400 md:text-lg"
          >
            Full-stack developer and AI-focused builder turning complex ideas into thoughtful, reliable digital experiences — from web products to intelligent applications.
          </motion.p>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: .32 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="lime-button inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="outline-button inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-medium">
              Let’s talk <ArrowDownRight size={17} />
            </a>
          </motion.div>
          <div className="mt-12 flex items-center gap-5 text-zinc-500">
            <a aria-label="GitHub" href="https://github.com/dev-yashgupta" target="_blank" rel="noreferrer" className="social-link"><Github size={19}/></a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/developer-yash/" target="_blank" rel="noreferrer" className="social-link"><Linkedin size={19}/></a>
            <a aria-label="Email" href="mailto:yashgupta9437@gmail.com" className="social-link"><Mail size={19}/></a>
            <span className="ml-2 h-px w-16 bg-white/15" />
            <span className="font-mono text-[10px] uppercase tracking-[.2em]">Based in India · Open to build</span>
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: .94, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: .8, delay: .24, type: "spring", stiffness: 80 }}
          className="hero-profile-card relative mx-auto w-full max-w-[390px] overflow-hidden rounded-[2rem] border border-white/10 p-3"
        >
          <div className="relative overflow-hidden rounded-[1.45rem] bg-[#171a16]">
            <img src="/software-engineer-headshot.png" alt="Portrait of Yash Gupta" className="h-[430px] w-full object-cover object-center opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d0b] via-transparent to-transparent" />
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-white backdrop-blur">
              <Sparkles size={12} className="text-lime-300" /> Building with purpose
            </div>
            <div className="absolute bottom-5 left-5 right-5">
              <p className="font-mono text-[10px] uppercase tracking-[.25em] text-lime-300">Developer / Creator</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-white">Yash Gupta</p>
              <p className="mt-1 text-sm text-zinc-300">Code, creativity & a little curiosity.</p>
            </div>
          </div>
          <div className="flex items-center justify-between px-2 pb-1 pt-4 font-mono text-[9px] uppercase tracking-[.18em] text-zinc-500">
            <span>Portfolio / 2026</span><span>01 — 04</span>
          </div>
        </motion.div>
      </div>
      <a href="#about" aria-label="Scroll to about section" className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-zinc-500 transition hover:text-lime-300">
        <ArrowDownRight className="rotate-45" size={21} />
      </a>
    </section>
  )
}
