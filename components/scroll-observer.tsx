"use client"

import { useEffect } from "react"

export function ScrollObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            console.log("[v0] Scroll Observer - Adding animate class to:", entry.target.className)
            entry.target.classList.add("animate")
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      },
    )

    const timer = setTimeout(() => {
      const animatingElements = document.querySelectorAll(
        ".scroll-fade-in, .scroll-fade-in-left, .scroll-fade-in-right, .scroll-scale-in",
      )
      console.log("[v0] Scroll Observer - Found elements to observe:", animatingElements.length)

      animatingElements.forEach((el) => {
        observer.observe(el)
      })
    }, 100)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return null
}
