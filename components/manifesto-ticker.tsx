"use client"

const focusAreas = [
  "FULL-STACK ENGINEERING",
  "APPLIED AI",
  "PRODUCT THINKING",
  "MOBILE EXPERIENCES",
  "BUILD / TEST / REFINE",
]

export function ManifestoTicker() {
  return (
    <section className="manifesto-ticker relative overflow-hidden" aria-label="Areas of focus">
      <p className="sr-only">Areas of focus: {focusAreas.join(", ")}.</p>
      <div className="ticker-label font-mono text-[9px] uppercase tracking-[.2em]">A FEW THINGS I CARE ABOUT</div>
      <div className="ticker-window">
        <div className="ticker-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy}>
              {focusAreas.map((area) => (
                <span className="ticker-item" key={area}>
                  <i aria-hidden="true">✳</i>{area}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="ticker-end font-mono text-[9px] uppercase tracking-[.2em]">ALWAYS IN PROGRESS</div>
    </section>
  )
}
