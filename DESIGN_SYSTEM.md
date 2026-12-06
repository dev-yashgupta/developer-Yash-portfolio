# Portfolio Design System

## Art direction

**Creative developer field notes** — a personal, expressive portfolio that feels like a small digital studio rather than a generic résumé template. The visual language combines deep green-black surfaces, warm off-white typography, a sharp lime accent, editorial type, diagram-like details, and layered image treatment.

The goal is not to add visual noise. Each unusual element should communicate something:
- Interactive grid = curiosity and experimentation
- Cut-corner portrait + orbit lines = a human profile with a technical point of view
- Moving focus ticker = areas of practice and a sense of momentum
- Oversized outlined type = editorial identity
- Featured project layout = work shown with hierarchy, not a row of identical cards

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

- Use a centered content width around 1440px for the hero and 1280px for content sections.
- Use oversized display type with tight tracking, one outlined line, and one accent line.
- Use short uppercase monospace labels to create a field-notes / design-journal feel.
- Prefer asymmetry, varied card sizes, and intentional overlaps over uniform card grids.
- Preserve generous spacing, comfortable reading widths, and clear responsive hierarchy.

## Components

- Navigation: fixed compact navigation, indexed links, and a thin scroll progress line.
- Hero: statement-led heading, pointer-reactive technical grid, cut-corner portrait, orbit lines, floating process chips, and a three-part focus row.
- Ticker: accessible, duplicated horizontal focus strip that pauses on hover and disables movement under reduced-motion preferences.
- Projects: a featured ShortX case-study card followed by four smaller project cards, with a pointer spotlight and real repository destinations.
- Contact: clearly state that the form prepares an email via the visitor's mail application; no false server-submit success state.
- Skills/certifications/experience: use the same palette, quiet borders, and motion-reveal behavior.

## Motion and accessibility

- Use Motion for meaningful entrances, scroll progress, scroll reveals, and menu transitions — not constant ambient effects.
- Apply `MotionConfig reducedMotion="user"` and use CSS fallbacks for the marquee.
- Keep semantic landmarks, labelled controls, descriptive image alt text, visible keyboard focus, and usable touch targets.
- Important content remains visible on touch devices and does not depend on hover.

## 21st.dev references

- [Interactive Grid](https://21st.dev/@balick/components/interactive-grid) — pointer-reactive background grid, used as a design reference for the hero's lightweight CSS implementation.
- [Spotlight Card](https://docs.21st.dev/@jahed/components/spotlight-card) — cursor-following light as a reference for the project's CSS radial spotlight.
- [Marquee](https://21st.dev/@infiniterraetincelle/components/marquee) — edge-faded repeated motion as a reference for the focus ticker.

The components are adapted to this portfolio's design tokens rather than imported wholesale. This keeps the interface cohesive and avoids extra runtime dependencies.
