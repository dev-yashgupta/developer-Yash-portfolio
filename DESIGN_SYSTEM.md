# Portfolio Design System

## Art direction

**Editorial developer portfolio** — restrained, confident, technical, and human. The visual system uses deep green-black surfaces, warm off-white typography, and a single acid-lime accent. Avoid the previous mix of purple gradients, excessive glows, glass effects, and constant pulsing animations.

## Tokens

| Token | Value | Purpose |
| --- | --- | --- |
| Background | `#090b09` | Main canvas |
| Alternate surface | `#0c0f0b` | Section contrast |
| Card surface | `#111410` | Component base |
| Foreground | `#f3f4ef` | Primary text |
| Muted text | `#a0a69a` | Supporting text |
| Accent | `#c6f36b` | CTAs, highlights, active states |
| Border | `rgba(255,255,255,.09)` | Quiet separation |

## Layout and typography

- Use a centered content width around 1280px with consistent horizontal gutters.
- Use large, tightly tracked display headings and short uppercase monospace section labels.
- Prefer generous vertical spacing and responsive two- or three-column grids.
- Keep text measure comfortable; use muted color for supporting copy rather than reducing readability.

## Components

- Navigation: fixed, compact, with an opaque blurred surface after scroll and a collapsible mobile menu.
- Hero: statement-led heading, clear primary/secondary actions, social links, and a portrait card.
- Project cards: one image, category, concise summary, technology labels, and a real GitHub destination. Do not render placeholder live-demo links.
- Contact: clearly state that the form prepares an email via the visitor's mail application; no false server-submit success state.
- Skills/certifications/experience: consistent borders, radius, typography, and spacing.

## Motion and accessibility

- Use Motion for meaningful entrances, scroll reveals, and menu transitions — not constant ambient animation.
- Respect `prefers-reduced-motion` through Motion's reduced-motion hook where applicable and CSS fallbacks.
- Keep semantic landmarks, labelled controls, descriptive image alt text, visible keyboard focus, and usable touch targets.
- Ensure mobile layouts do not depend on hover to reveal important content.

## 21st.dev usage

Treat 21st.dev as a component discovery source. Inspect component implementation and dependencies before adding it. Reuse this design system's tokens and avoid installing a component that introduces a competing visual language.
