"use client"

import { useEffect } from "react"

export function GlobalCursorLight() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    if (!finePointer.matches || reducedMotion.matches) return

    const root = document.documentElement
    let frame = 0

    const moveLight = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return

      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--site-cursor-x", `${event.clientX}px`)
        root.style.setProperty("--site-cursor-y", `${event.clientY}px`)
        root.style.setProperty("--site-cursor-opacity", "1")
      })
    }

    const hideLight = () => {
      root.style.setProperty("--site-cursor-opacity", "0")
    }

    window.addEventListener("pointermove", moveLight, { passive: true })
    window.addEventListener("blur", hideLight)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", moveLight)
      window.removeEventListener("blur", hideLight)
      root.style.removeProperty("--site-cursor-x")
      root.style.removeProperty("--site-cursor-y")
      root.style.removeProperty("--site-cursor-opacity")
    }
  }, [])

  return (\n    <div className="site-cursor-light" aria-hidden="true">\n      <span className="site-cursor-ring" />\n      <span className="site-cursor-dot" />\n    </div>\n  )
}
