# Yash Gupta — Developer Portfolio

A creative-developer portfolio built with Next.js 14, React, Tailwind CSS, Lucide icons, and Motion for React.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Motion

Motion powers the hero reveal, scroll progress, mobile navigation transitions, and project/section entrances. The app imports React APIs from `motion/react` and uses `MotionConfig reducedMotion="user"` to respect accessibility preferences.

```bash
npm install motion
npx motion-ai
```

The Motion AI Kit installs the `/motion` skill and documentation MCP integration for a supported coding agent. Choose project-level installation when prompted. See the [Motion AI Kit guide](https://motion.dev/docs/ai-kit-install).

## UI/UX Pro Max

For the UI design-system workflow, install the skill for Codex from the project root:

```bash
npx ui-ux-pro-max-cli init --ai codex
```

The portfolio art direction and implementation rules are recorded in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md). See the [UI UX Pro Max skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).

## 21st.dev components and agent skills

Install the agent skills:

```bash
npx skills add 21st-dev/skill
```

Or install the verified skill pack globally:

```bash
npx @21st-dev/cli skills install --global
npx @21st-dev/cli login
```

The current design references [Interactive Grid](https://21st.dev/@balick/components/interactive-grid), [Spotlight Card](https://docs.21st.dev/@jahed/components/spotlight-card), and [Marquee](https://21st.dev/@infiniterraetincelle/components/marquee). Their ideas are adapted to the portfolio's design tokens with lightweight CSS rather than importing unrelated styling or adding runtime dependencies.

## Build

```bash
npm run build
```

The contact form uses a `mailto:` handoff. It does not claim to send through a server-side form service.
