"use client"

import { useEffect, useState } from "react"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react"

const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: .001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.div aria-hidden="true" className="scroll-progress fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-lime-300" style={{ scaleX: progress }}/>
      <motion.header initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .5 }} className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-white/10 bg-[#090b09]/88 shadow-2xl shadow-black/20 backdrop-blur-xl" : "bg-transparent"}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="group flex items-center gap-3">
            <span className="nav-monogram flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold text-black transition-transform group-hover:-rotate-6">YG</span>
            <span className="text-sm font-semibold tracking-tight text-white">Yash Gupta<span className="text-lime-300">.</span><small className="ml-2 hidden font-mono text-[8px] font-normal uppercase tracking-[.2em] text-zinc-600 lg:inline">Developer / AI</small></span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item, index) => (
              <a key={item.href} href={item.href} className="nav-link group relative">
                <span className="nav-link-index">0{index + 1}</span>{item.label}
              </a>
            ))}
            <a href="mailto:yashgupta9437@gmail.com" className="lime-button inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold">Let’s connect <ArrowUpRight size={14}/></a>
          </div>
          <button className="rounded-full border border-white/10 p-2 text-white md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={19}/> : <Menu size={19}/>}</button>
        </nav>
        <AnimatePresence>
          {open && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-white/10 bg-[#090b09]/95 px-5 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1 py-4">{navItems.map((item, index) => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-center gap-4 rounded-lg px-3 py-3 text-sm text-zinc-300 hover:bg-white/5 hover:text-lime-300"><span className="font-mono text-[9px] text-lime-300/60">0{index + 1}</span>{item.label}</a>)}</div>
          </motion.div>}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
