# Yash Gupta — Developer Portfolio

An editorial-style developer portfolio built with Next.js 14, React, Tailwind CSS, Lucide icons, and Motion for React.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Motion

Motion is used for the hero reveal, navigation menu, and scroll-triggered section/card entrances. The project imports its React APIs from `motion/react`.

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

The portfolio direction and implementation rules are recorded in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md). See the [UI/UX Pro Max skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).

## 21st.dev components and agent skills

Install the 21st.dev skills:

```bash
npx skills add 21st-dev/skill
```

Or use the CLI directly:

```bash
npx @21st-dev/cli skills install --global
npx @21st-dev/cli login
```

Search the component library, inspect the real component code and dependencies, then adapt components to the existing design tokens rather than pasting unrelated styles. For example:

```bash
21st search "portfolio project card"
```

See [21st.dev](https://21st.dev/) and the [21st agent skills](https://github.com/21st-dev/skill).

## Build

```bash
npm run build
```

The contact form uses a `mailto:` handoff. It does not claim to send through a server-side form service.
