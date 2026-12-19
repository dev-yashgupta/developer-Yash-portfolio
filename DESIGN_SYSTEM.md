# Portfolio Design System

## Art direction

Creative developer field notes with an engineering-first content hierarchy. Deep green-black surfaces, warm off-white type, acid-lime accents, oversized editorial headlines, a pointer-reactive grid, a portrait taken from the master-branch asset, and purposeful Motion transitions.

## Content priorities

1. Software Engineer identity: backend APIs, full-stack applications, and applied AI.
2. Resume-backed proof: internships, shipped projects, education, Intel recognition, leadership, and certifications.
3. Direct paths to project repositories, live products, LinkedIn, GitHub, and email.

## Tokens

| Token | Value | Purpose |
| --- | --- | --- |
| Background | `#090b09` | Main canvas |
| Alternate surface | `#0c0f0b` | Section contrast |
| Card surface | `#111410` | Component base |
| Foreground | `#f3f4ef` | Primary text |
| Muted text | `#a0a69a` | Supporting text |
| Accent | `#c6f36b` | CTAs and highlights |
| Border | `rgba(255,255,255,.09)` | Quiet separation |

## Components

- Hero uses `/software-engineer-headshot.png`, matching the portrait asset in `master`.
- Featured projects are Short-X, HealthBridge AI, LuxeCommerce, and OptiLeave; live links are shown only when supplied in the resume.
- A separate academic-build list captures selected mobile, education, computer-vision, and classical-AI projects.
- Experience distinguishes internships from education; recognition and certifications have their own sections.
- Contact details use the latest resume email, phone, location, and LinkedIn profile.

## Motion and accessibility

Use Motion for hero entrances, scroll reveals, and mobile navigation. A high-contrast electric-blue cursor spotlight follows fine-pointer movement across every section, with a visible outlined tracking ring and bright center dot. Project cards use the same blue spotlight locally while lime remains reserved for the UI accent. Keep pointer effects subtle. Respect `prefers-reduced-motion` via `MotionConfig reducedMotion="user"` and CSS fallbacks. Keep keyboard focus visible and all important content available without hover.
