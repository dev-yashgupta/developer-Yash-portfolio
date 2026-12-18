"use client"

import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${formData.name}`)
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)
    window.location.href = `mailto:yashgupta.exe@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="border-t border-white/[.07] bg-[#090b09] py-28">
      <div className="section-shell">
        <div className="mb-14">
          <p className="section-kicker mb-5">07 / Start a conversation</p>
          <h2 className="section-title max-w-3xl">Building something<br/>that <span className="text-lime-300">matters?</span></h2>
          <p className="section-copy mt-6 max-w-xl text-sm">I’m open to software engineering opportunities, collaborations, and interesting technical challenges. Reach out and tell me what you’re working on.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <motion.aside initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="portfolio-card rounded-2xl p-7 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-zinc-500">Contact details</p>
            <a href="mailto:yashgupta.exe@gmail.com" className="mt-5 flex items-center gap-3 text-sm text-white transition hover:text-lime-300"><Mail className="text-lime-300" size={18}/>yashgupta.exe@gmail.com</a>
            <a href="tel:+918895256219" className="mt-4 flex items-center gap-3 text-sm text-white transition hover:text-lime-300"><Phone className="text-lime-300" size={18}/>+91 88952 56219</a>
            <p className="mt-4 flex items-start gap-3 text-sm text-zinc-400"><MapPin className="mt-0.5 text-lime-300" size={18}/><span>Rourkela, Odisha, India<br/><span className="text-xs text-zinc-600">Open to relocation · Bengaluru</span></span></p>
            <div className="my-8 h-px bg-white/10"/>
            <p className="mb-4 text-sm text-zinc-400">Elsewhere on the web</p>
            <div className="flex gap-3">
              <a aria-label="GitHub" href="https://github.com/dev-yashgupta" target="_blank" rel="noreferrer" className="social-link"><Github size={18}/></a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com/in/dev-yashgupta/" target="_blank" rel="noreferrer" className="social-link"><Linkedin size={18}/></a>
              <a aria-label="Email" href="mailto:yashgupta.exe@gmail.com" className="social-link"><Mail size={18}/></a>
            </div>
            <div className="mt-10 rounded-xl border border-lime-300/15 bg-lime-300/[.045] p-4">
              <span className="flex items-center gap-2 text-xs font-medium text-lime-200"><span className="h-2 w-2 rounded-full bg-lime-300"/>Open to opportunities</span>
              <p className="mt-2 text-xs leading-5 text-zinc-500">Software engineering, backend development, full-stack products, and applied AI.</p>
            </div>
          </motion.aside>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .08 }} className="portfolio-card rounded-2xl p-7 md:p-8">
            <h3 className="text-xl font-semibold text-white">Send a message</h3>
            <p className="mt-2 text-sm text-zinc-500">This opens your email app with the message already filled in.</p>
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-xs font-medium text-zinc-400">Your name
                  <input name="name" value={formData.name} onChange={event => setFormData({ ...formData, name: event.target.value })} required autoComplete="name" placeholder="Name" className="contact-field mt-2 w-full rounded-xl px-4 py-3 text-sm text-white outline-none"/>
                </label>
                <label className="block text-xs font-medium text-zinc-400">Email address
                  <input name="email" type="email" value={formData.email} onChange={event => setFormData({ ...formData, email: event.target.value })} required autoComplete="email" placeholder="you@example.com" className="contact-field mt-2 w-full rounded-xl px-4 py-3 text-sm text-white outline-none"/>
                </label>
              </div>
              <label className="block text-xs font-medium text-zinc-400">Your message
                <textarea name="message" value={formData.message} onChange={event => setFormData({ ...formData, message: event.target.value })} required rows={5} placeholder="Tell me a little about what you have in mind..." className="contact-field mt-2 w-full resize-y rounded-xl px-4 py-3 text-sm text-white outline-none"/>
              </label>
              <button type="submit" className="lime-button inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold">Prepare email <Send size={15}/></button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
