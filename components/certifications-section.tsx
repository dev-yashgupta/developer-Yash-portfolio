"use client"

import { motion } from "motion/react"
import { Award, ArrowUpRight } from "lucide-react"

const certifications = [
  { name: "Introduction to AI (25GPA104)", issuer: "Chandigarh University — Advance Credit Program", date: "2025", image: "/certifications/acp-ai.jpg", id: "ACP-L1-P1", skills: ["Artificial Intelligence", "Machine Learning"] },
  { name: "Basics of Java Programming (25GPA105)", issuer: "Chandigarh University — Advance Credit Program", date: "2025", image: "/certifications/acp-java.jpg", id: "ACP-L1-P2", skills: ["Java", "OOP"] },
  { name: "Badminton (25GPA201)", issuer: "Chandigarh University — Advance Credit Program", date: "2025", image: "/certifications/acp-badminton.jpg", id: "ACP-L1-P3", skills: ["Sports", "Badminton"] },
  { name: "Introduction to Data Science", issuer: "Wingspan", date: "October 2025", image: "/certifications/wingspan-ds.jpg", id: "Wingspan-DS-2025", skills: ["Data Science", "Analytics"] },
  { name: "Introduction to Natural Language Processing", issuer: "Wingspan", date: "October 2025", image: "/certifications/wingspan-nlp.jpg", id: "Wingspan-NLP-2025", skills: ["NLP", "AI"] },
  { name: "Introduction to Artificial Intelligence", issuer: "Wingspan", date: "October 2025", image: "/certifications/wingspan-ai.jpg", id: "Wingspan-AI-2025", skills: ["AI", "Machine Learning"] },
  { name: "Introduction to Deep Learning", issuer: "Wingspan", date: "October 2025", image: "/certifications/wingspan-dl.jpg", id: "Wingspan-DL-2025", skills: ["Deep Learning", "Neural Networks"] },
  { name: "Computer Vision 101", issuer: "Wingspan", date: "October 2025", image: "/certifications/wingspan-cv.jpg", id: "Wingspan-CV-2025", skills: ["Computer Vision", "Image Processing"] },
  { name: "Introduction to Robotic Process Automation", issuer: "Wingspan", date: "October 2025", image: "/certifications/wingspan-rpa.jpg", id: "Wingspan-RPA-2025", skills: ["RPA", "Automation"] },
  { name: "Python (Basic)", issuer: "HackerRank", date: "2024", image: "/certifications/hackerrank-python.jpg", id: "HackerRank Badge", skills: ["Python", "Problem Solving"] },
  { name: "JavaScript (Intermediate)", issuer: "HackerRank", date: "2024", image: "/certifications/hackerrank-js.jpg", id: "HackerRank Badge", skills: ["JavaScript", "Web Development"] },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="border-t border-white/[.07] bg-[#0c0f0b] py-28">
      <div className="section-shell">
        <div className="mb-14">
          <p className="section-kicker mb-5">05 / Learning milestones</p>
          <h2 className="section-title">Proof of <span className="text-lime-300">curiosity.</span></h2>
          <p className="section-copy mt-5 max-w-2xl text-sm">Courses and credentials that reflect a continued interest in engineering, AI, and problem-solving.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.id + cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .15 }}
              transition={{ duration: .4, delay: (index % 3) * .06 }}
              className="portfolio-card group overflow-hidden rounded-2xl"
            >
              <div className="relative h-40 overflow-hidden bg-[#171b15]">
                <img src={cert.image} alt={`${cert.name} certificate`} loading="lazy" className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-100"/>
                <div className="absolute inset-0 bg-gradient-to-t from-[#111410] via-transparent to-transparent"/>
                <Award className="absolute right-4 top-4 text-lime-300" size={20}/>
              </div>
              <div className="p-5">
                <p className="font-mono text-[9px] uppercase tracking-[.16em] text-lime-300">{cert.date}</p>
                <h3 className="mt-2 min-h-[3.25rem] text-base font-semibold leading-6 text-white">{cert.name}</h3>
                <p className="mt-2 text-xs leading-5 text-zinc-500">{cert.issuer}</p>
                <div className="mt-4 flex flex-wrap gap-2">{cert.skills.map(skill => <span key={skill} className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-zinc-400">{skill}</span>)}</div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] text-zinc-600"><span>Credential: {cert.id}</span><ArrowUpRight size={13}/></div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
